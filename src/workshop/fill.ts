// t is height from the bottom divided by total height. Cone vertex is at the top.
export function fraction(k:number,t:number) {
  if(!Number.isInteger(k)||k<0||k>2||!(t>=0 && t<=1)) throw RangeError("Invalid vessel or level");
  return k===0?t:k===1?t*(3-t*(3-t)):t*t*(3-2*t);
}

export function fillTarget(k:number, target:number) {
  if(!(target>=0 && target<=1)) throw RangeError("Invalid volume fraction");
  // All curves are continuous and strictly increasing inside (0,1).
  let lo=0,hi=1;
  for(let i=0;i<48;i++){
    const mid=(lo+hi)/2;
    if(fraction(k,mid)<target) lo=mid;
    else hi=mid;
  }
  const exactLevel=target===0||target===1?target:(lo+hi)/2;
  const a=Math.floor(exactLevel*100), b=Math.ceil(exactLevel*100);
  const level=Math.abs(fraction(k,a/100)-target)<=Math.abs(fraction(k,b/100)-target)?a:b;
  return {exactLevel,level};
}
