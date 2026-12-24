#include <algorithm>
#include <cmath>
#include <vector>
#include <thread>
#include <atomic>
#include <cstdio>
using namespace std;
struct V{float x,y,z;float& operator[](int i){return (&x)[i];}
V operator+(V a)const{return{x+a.x,y+a.y,z+a.z};} V operator-(V a)const{return{x-a.x,y-a.y,z-a.z};} V operator*(float t)const{return{x*t,y*t,z*t};}
float dot(V a)const{return x*a.x+y*a.y+z*a.z;} V cross(V a)const{return {y*a.z-z*a.y,z*a.x-x*a.z,x*a.y-y*a.x};}
V unit()const{return *this*(1.f/sqrtf(max(dot(*this),1e-20f)));}};
struct Tri{V a,u,v,m;};
struct Node{V lo={1e8,1e8,1e8},hi={-1e8,-1e8,-1e8};int l=0,r=0,a=0,b=0;
void add(V p){for(int k=0;k<3;k++){lo[k]=min(lo[k],p[k]);hi[k]=max(hi[k],p[k]);}}};
vector<Tri> tri;vector<Node> nodes;
int build(int a,int b){
int id=nodes.size();nodes.emplace_back();Node n;
for(int j=a;j<b;j++){auto&t=tri[j];n.add(t.a);n.add(t.a+t.u);n.add(t.a+t.v);}
if(b-a<=6){n.a=a;n.b=b;}else{V d=n.hi-n.lo;int k=d.y>d.x?1:0;if(d.z>d[k])k=2;int m=(a+b)/2;
nth_element(tri.begin()+a,tri.begin()+m,tri.begin()+b,[=](Tri&u,Tri&v){return u.m[k]<v.m[k];});n.l=build(a,m);n.r=build(m,b);}
nodes[id]=n;return id;}
float trace(V o,V d){
V inv={1/d.x,1/d.y,1/d.z};float t=55;int stack[80]={0},s=1;
while(s){auto&n=nodes[stack[--s]];float a=0,b=t;for(int k=0;k<3;k++){float u=(n.lo[k]-o[k])*inv[k],v=(n.hi[k]-o[k])*inv[k];a=max(a,min(u,v));b=min(b,max(u,v));}if(b<a)continue;
if(n.l){stack[s++]=n.l;stack[s++]=n.r;continue;}
for(int i=n.a;i<n.b;i++){auto&f=tri[i];V p=d.cross(f.v),q=o-f.a;float det=f.u.dot(p);if(fabs(det)<1e-8)continue;float w=1/det,u=q.dot(p)*w;if(u<0||u>1)continue;V h=q.cross(f.u);float v=d.dot(h)*w;if(v<0||v+u>1)continue;float r=f.v.dot(h)*w;if(r>.012&&r<t)t=r;}
}return t;}
int main(int argc,char**argv){int count;fread(&count,4,1,stdin);vector<V> pos(count),nor(count);fread(pos.data(),12,count,stdin);fread(nor.data(),12,count,stdin);
int f[3];while(fread(f,4,3,stdin)==3){V a=pos[f[0]],b=pos[f[1]],c=pos[f[2]];tri.push_back({a,b-a,c-a,(a+b+c)*(1.f/3)});}
build(0,tri.size());int R=atoi(argv[1]);fprintf(stderr,"%d vertices %zu triangles %d rays\n",count,tri.size(),R);vector<unsigned char> out(count);atomic<int> next(0);
auto task=[&](){for(;;){int j=next.fetch_add(128);if(j>=count)break;for(int i=j;i<min(count,j+128);i++){
V n=nor[i].unit(),o=pos[i]+n*.034f,u=n.cross(fabs(n.y)>.95?V{1,0,0}:V{0,1,0}).unit(),v=n.cross(u);
float sum=0;for(int k=0;k<R;k++){float r=(k+.5f)/R,ang=2.399963f*k;V d=(u*cosf(ang)+v*sinf(ang))*sqrtf(r)+n*sqrtf(1-r);float t=trace(o,d);sum+=1.f/(1+t*.116f+t*t*.002f);}
out[i]=round(255*(1-sum/R));}}};
vector<thread> pool;for(int i=0;i<8;i++)pool.emplace_back(task);for(auto&t:pool)t.join();fwrite(out.data(),1,count,stdout);}
