// Offline extension for the Classic Materials 1.0 painter. Original positions
// locate a motif. Measure its local coordinates on the selected B body only.
#pragma once
namespace fit {
constexpr unsigned count = 8050;
V body[count], here, point;
float influence;
void load(const char* path) {
    static_assert(sizeof(V)==12);
    if (!path) throw runtime_error("Missing fitted positions");
    ifstream file(path, ios::binary);
    if (!file.read(reinterpret_cast<char*>(body),sizeof(body)) || file.peek()!=EOF)
        throw runtime_error("Wrong Classic body size");
    for(unsigned i=0;i<count;i++){
        V delta=body[i]-verts[i].p;
        if(!(dot(delta,delta)<.25f)) throw runtime_error("Incorrect body order");
    }
}
void sample(unsigned tri, float a,float b,float c,V p, float wing, float head, float tail){
    point=p;
    auto [i,j,k]=ix[tri];
    here=body[i]*a+body[j]*b+body[k]*c;
    influence=sm(-1.16f,-.61f,p.x)*sm(2.46f,2.17f,p.x)*sm(.54f,.91f,p.y)*
        sm(2.69f,2.32f,p.y)*sm(.27f,.04f,max({wing,head,tail}));
}
enum Chart { side, honey, current, jewel };
struct XY {float x,y;};
XY project(Chart type,V p){
    float x=p.x,y=p.y,z=abs(p.z);
    if(type==honey) return {(x+.27f*z+.18f*y)*2.21f,(y-.23f*x)*2.21f};
    if(type==current) return {x+.128f*z, y-1.48f-.194f*sinf(3*x-2.67f)-.58f*sm(1,1.73f,x)};
    if(type==jewel) return {x+.051f*z-.271f,y-1.433f-.41f*sm(.91f,1.86f,x)};
    return {x,y};
}
struct Pin { V original, placed, right, up; };
using Pins=vector<Pin>;
// Each center is resolved only once. Coordinates may overlap on the other
// side of the leg. Keep all solutions and select the closest original patch.
const Pins& centers(Chart type, int u, int v) {
    static map<tuple<int,int,int>,Pins> cache;
    auto [it,inserted]=cache.try_emplace({type,u,v});
    Pins& pins=it->second;
    if(!inserted)return pins;
    float x=u*.00001f,y=v*.00001f;
    for(unsigned t=0;t<12002;t++){
        auto [i,j,k]=ix[t];
        V origin=verts[i].p, d=verts[j].p-origin, e=verts[k].p-origin;
        XY b=project(type,verts[j].p),c=project(type,verts[k].p);
        float s=0,r=0;
        // A few Newton steps account for the curve of the band or spotted row.
        for(int n=0;n<4;n++){
            auto p=origin+d*s+e*r;
            auto q=project(type,p);
            if(n){
                b=project(type,p+d*.02f);
                c=project(type,p+e*.02f);
            }
            float dx=b.x-q.x, dy=b.y-q.y, ex=c.x-q.x, ey=c.y-q.y;
            float det=dx*ey-ex*dy;
            if(abs(det)<1e-12f)break;
            float h=(n?.02f:1.f)/det;
            s+=((x-q.x)*ey-(y-q.y)*ex)*h;
            r+=((y-q.y)*dx-(x-q.x)*dy)*h;
            if(n==0 && min({s,r,1-s-r})<-.35f)break;
            if(type==side||type==honey)break;
        }
        if(min({s,r,1-s-r})<-.0001f)continue;
        V p=origin+d*s+e*r;
        auto q=project(type,p);
        if(sq(q.x-x)+sq(q.y-y)>1e-8f)continue;
        if(p.y<.4f||p.y>2.83f||p.x< -1.45f||p.x>2.74f)continue;
        if(max({verts[i].wing,verts[j].wing,verts[k].wing})>.5f)continue;
        V m=body[j]-body[i], n=body[k]-body[i], normal=norm(cross(m,n));
        // A local orthonormal frame keeps the original tip angle on both sides.
        if(normal.z<0)normal=normal*(-1);
        V right=norm(cross({0,1,0},normal)), up=norm(cross(normal,right));
        pins.push_back({p,body[i]+m*s+n*r,right,up});
    }
    return pins;
}
XY fitted(Chart type, float u, float v, float dx, float dy, float radius) {
    if(influence<=0 || sq(dx)+sq(dy)>sq(radius*2.f))return {dx,dy};
    const Pin *best=nullptr;
    float ds=sq(radius*2.65f);
    for(const auto& pin:centers(type,round(u*100000),round(v*100000))){
        V d=point-pin.original;
        float h=dot(d,d);
        if(h<ds){ds=h;best=&pin;}
    }
    if(!best)return {dx,dy};
    V offset=here-best->placed;
    float tx=dot(offset,best->right),ty=dot(offset,best->up);
    float length=sqrtf(dot(offset,offset)), projected=sqrtf(tx*tx+ty*ty);
    if(projected<1e-6f)return {dx,dy};
    float weight=influence*sm(2.f,1.38f,sqrtf(dx*dx+dy*dy)/radius);
    float scale=length/projected;
    return {dx+weight*(tx*scale-dx),dy+weight*(ty*scale-dy)};
}
}
