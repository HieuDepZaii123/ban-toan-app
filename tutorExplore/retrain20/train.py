"""Word RNN: next token prediction, with goal as final token, CPU only."""
import re,json,numpy as np
from pathlib import Path
rng=np.random.default_rng(37)
groups={
"radius":"bán kính đường tròn|bán kính của mặt cầu|tìm bán kính mặt cầu|đường tròn có bán kính bằng|mặt cầu có bán kính bằng",
"distance":"khoảng cách từ điểm đến mặt phẳng|khoảng cách từ tới mặt phẳng|điểm cách mặt phẳng bao nhiêu|tính khoảng cách|khoảng cách giữa điểm và mặt phẳng",
"limit":"giới hạn|tính lim|tính giới hạn khi tiến tới|giới hạn của phân thức|lim limits to infty dfrac",
"horizontal":"tiệm cận ngang|tiệm cận ngang của đồ thị|đường tiệm cận ngang|phương trình tiệm cận ngang|đồ thị có tiệm cận ngang|tiệm cận ngang của đồ thị là bằng",
"vertical":"tiệm cận đứng|tiệm cận đứng của đồ thị|đường tiệm cận đứng|phương trình tiệm cận đứng|đồ thị có tiệm cận đứng|tiệm cận đứng của đồ thị là bằng",
"log":"log cơ số|logarit|giá trị của log|hiệu hai logarit|log log",
"series":"tổng của cấp số nhân lùi vô hạn|tổng vô hạn|tổng cấp số nhân vô hạn|tổng của dãy nhân vô hạn|tổng các số hạng của cấp số nhân lùi vô hạn",
"extreme":"đạt cực tiểu tại|đạt cực đại tại|hoành độ điểm cực đại|hoành độ điểm cực tiểu|cực đại tại điểm nào",
"area":"diện tích hình phẳng giới hạn bởi|diện tích giữa hai đồ thị|diện tích miền giới hạn bởi|diện tích phần hình phẳng|diện tích hình phẳng|diện tích giữa và|diện tích phần kẹp giữa và",
"normal":"vuông góc với|tích vô hướng bằng không|hai vectơ vuông góc|giá trị để vuông góc|tìm m để vuông góc",
"plane":"mặt phẳng đi qua có vectơ pháp tuyến|mặt phẳng có phương trình|phương trình mặt phẳng|tìm hằng số của mặt phẳng|pháp tuyến có phương trình",
"triangle":"tam giác có độ dài bằng|tam giác biết hai cạnh|cạnh thứ ba|tam giác tính cạnh|độ dài cạnh đối diện",
"cos":"số nghiệm của phương trình cos|bao nhiêu nghiệm cos|đếm nghiệm cos|số nghiệm cos trên đoạn|phương trình cos có mấy nghiệm",
"union":"thích cả hai|ít nhất một trong hai|lớp có bao nhiêu bạn|tổng số học sinh thích|số bạn thích cả hai"
}
groups.update({
"complex":"số phức liên hợp|phần ảo của z|môđun số phức|phần thực của số phức|lũy thừa của i|liên hợp của z|phần ảo khi biết liên hợp",
"vector":"vectơ chỉ phương của đường thẳng|tọa độ vectơ ab|tổng hai vectơ|vectơ chỉ phương|cộng vectơ|đường thẳng có vectơ chỉ phương nào",
"exponential":"giải phương trình mũ|hàm mũ cùng cơ số|so sánh số mũ|phương trình mũ có nghiệm nào|tìm x trong phương trình mũ",
"arithmetic":"cấp số cộng|công sai của dãy|dãy nào có hiệu không đổi|dãy số là cấp số cộng|chọn cấp số cộng",
"integral":"tích phân xác định|cộng hai tích phân|tích phân của f trên đoạn|tổng tích phân|tính tích phân từ đến|giá trị tích phân",
"quartic":"đồ thị bậc bốn có hai đỉnh|đếm giao điểm đồ thị bậc|đồ thị bậc bốn đếm nghiệm|đỉnh đáy hỏi số nghiệm|đường thẳng cắt đồ thị bậc bốn",
"cylinder":"bán kính hình trụ|hình trụ có diện tích xung quanh|hình trụ cao bán kính|tính bán kính đáy trụ|hình trụ có bán kính bao nhiêu"
})
groups['log']+='|giải bất phương trình logarit|giải log cơ số của x|phương trình logarit có nghiệm'
for tag,name in [('horizontal','ngang'),('vertical','đứng')]:
 groups[tag]+='|hàm có tiệm cận '+name+' không|tiệm cận '+name+' nằm ở đâu|đồ thị hàm số có tiệm cận '+name+' tại đâu'
def tokens(s):return re.findall('[a-zà-ỹ]+',s.lower())
rows=[(tokens(p+' '+s+' '+e), '@'+k) for k,g in groups.items() for s in g.split('|') for p in ['','tìm','hãy tính','cho biết'] for e in ['','là','bằng']]
noise=tokens('cho biết có là nào của tính bằng này bằng bao nhiêu nghiệm hãy tìm xác định giá trị mấy trên tại đâu')
aug=[]
for words,label in rows:
 w=words.copy()
 for _ in range(4):w.insert(int(rng.integers(len(w)+1)),str(rng.choice(noise)))
 aug.append((w,label))
rows+=aug
v=['?','<','>']+sorted(set(w for a,k in rows for w in a+[k]))
seq=[[1]+[v.index(w) for w in a]+[2,v.index(k)] for a,k in rows]
Path('retrain20/rows.json').write_text(json.dumps(rows));N=len(v);H=36
E,R,O=[rng.normal(0,.13,size=shape) for shape in [(N,H),(H,H),(H,N)]]
P=[E,R,O];M=[np.zeros_like(x) for x in P];V=[x.copy() for x in M]
it=0
for epoch in range(22):
 loss=0
 for ids in np.array_split(rng.permutation(len(seq)),15):
  it+=1
  a=np.array([seq[i]+[0]*(28-len(seq[i])) for i in ids])
  h=np.zeros((len(a),H));cache=[]
  for x,y in zip(a.T,a.T[1:]):
   if not y.any():break
   prev=h;h=np.tanh(E[x]+prev@R);p=np.exp(h@O);p/=p.sum(1,keepdims=True)
   idx=np.arange(len(a));loss-=np.log(p[idx,y])[y>0].sum()
   p[idx,y]-=1;p*=np.where(x==2,5,y>0)[:,None]/len(a)
   cache.append((x,prev,h,p))
  dE,dR,dO=[np.zeros_like(x) for x in P];dh=0
  for x,prev,h,p in cache[::-1]:
   dO+=h.T@p;dz=(dh+p@O.T)*(1-h*h);np.add.at(dE,x,dz);dR+=prev.T@dz;dh=dz@R.T
  for w,g,m,b in zip(P,[dE,dR,dO],M,V):
   m*=.9;m+=.1*g;b*=.999;b+=.001*g*g;w-=.012*m/(1-.9**it)/(np.sqrt(b/(1-.999**it))+1e-8)
 if epoch in (0,21):print(epoch+1,loss/sum(len(x)-1 for x in seq))
assert all(np.isfinite(w).all() for w in P)
print(len(rows),sum(x.size for x in P),N)
Path('server/chat/wordPlan.json').write_text(json.dumps(dict(v=v,E=E.round(6).tolist(),R=R.round(6).tolist(),O=O.round(6).tolist())),encoding='utf8')




