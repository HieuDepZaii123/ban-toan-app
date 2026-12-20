import fs from 'node:fs'
import {tutorMath} from './server/chat/tutorMath.ts'

const lines = fs.readFileSync('data/variants/thpt-77-variants.jsonl', 'utf8')
  .split('\n')
  .filter(l => l.trim())
  .map(l => JSON.parse(l))

const expected = {
  'var-001': '-6', 'var-002': '-6', 'var-003': '-6', 'var-004': '-6', 'var-005': '-6',
  'var-006': '1', 'var-007': '1', 'var-008': '1', 'var-009': '1', 'var-010': '1',
  'var-011': '3', 'var-012': '3', 'var-013': '3', 'var-014': '3', 'var-015': '3',
  'var-016': '1,3,5,7', 'var-017': '1,3,5,7', 'var-018': '1,3,5,7', 'var-019': '1,3,5,7', 'var-020': '1,3,5,7',
  'var-021': '?', 'var-022': '?', 'var-023': '?', 'var-024': '?', 'var-025': '?',
  'var-026': '-2/3', 'var-027': '-2/3', 'var-028': '-2/3', 'var-029': '-2/3', 'var-030': '-2/3',
  'var-031': '-6', 'var-032': '-6', 'var-033': '-6', 'var-034': '-6', 'var-035': '-6',
  'var-036': '-2<x<0', 'var-037': '-2<x<0', 'var-038': '-2<x<0', 'var-039': '-2<x<0', 'var-040': '-2<x<0',
  'var-041': 'x³+3x²-1', 'var-042': 'x³+3x²-1', 'var-043': 'x³+3x²-1', 'var-044': 'x³+3x²-1', 'var-045': 'x³+3x²-1',
  'var-046': '6', 'var-047': '6', 'var-048': '6', 'var-049': '6', 'var-050': '6',
}

Object.assign(expected,{'var-001':'6','var-002':'?','var-003':'6','var-004':'6','var-005':'6','var-038':'?','var-040':'x>-2'})
for(let i=6;i<=10;i++) expected['var-'+String(i).padStart(3,'0')]='(1;-1;-3)'
for(let i=46;i<=50;i++) expected['var-0'+i]='x=6'
for(let n=21;n<=25;n++) expected['var-0'+n]='4'
const matches=(ans,exp)=>ans.trim().split('\n').at(-1).replace(/^Kết quả = /,'').replace(/\s/g,'')===exp
let correct = 0
let autoCheckable = 0
let noAnswer = 0
let total = 0
let manual = []

for (const row of lines) {
  const id = row.id || row['-id'] || '???'
  const variant = row.variant || ''
  const res = tutorMath([{role: 'user', content: variant}], 'vi', 'solve', 'ask')
  const ans = res.fallback || ''
  total++
  const exp = expected[id]
  let status = 'manual'
  if (!ans) noAnswer++; if (exp === undefined) status = 'KHONG CO DU AP DAO'
  else if (exp === '?') {
    manual.push({id, variant, ans})
  } else if (!ans) {

    status = 'KHONG CO DA'
  } else if (matches(ans,exp)) {
    correct++
    autoCheckable++
    status = 'OK'
  } else {
    autoCheckable++
    status = 'SAI'
  }
  console.log(`${id.padEnd(7)} | ${status.padEnd(13)} | ${variant} => ${(ans || '(khong co tra loi)').replaceAll('\n', ' | ').slice(0, 100)}`)
}

console.log('\n=== KET QUA ===')
console.log(`Tong so cau: ${total}`)
console.log(`Dung (tu dong): ${correct}/${autoCheckable}`)
console.log(`Khong co tra loi: ${noAnswer}`)
console.log(`Nhan can xem lai (ke ca cau trong): ${manual.length}`)

if (autoCheckable > 0) {
  console.log(`Ti le dung: ${Math.round(correct / autoCheckable * 100)}%`)
}

if (manual.length > 0) {
  console.log('\n=== CAN KIEM TRA THU CONG (do thi bac 4) ===')
  for (const m of manual) {
    console.log(`${m.id}: ${m.variant}`)
    console.log(`   Tra loi: ${(m.ans || '(khong co)').replaceAll('\n', ' | ').slice(0, 200)}`)
  }
}

console.log('\n=== NHOM THEO CHU DE ===')
const groups = {}
for (const row of lines) {
  const id = row.id || row['-id'] || '???'
  const prefix = Math.ceil(Number(id.slice(-3))/5)
  if (!groups[prefix]) groups[prefix] = []
  groups[prefix].push(row)
}
for (const [g, rows] of Object.entries(groups)) {
  let gCorrect = 0, gTotal = 0, gNoAns = 0
  for (const r of rows) {
    const rid = r.id || r['-id'] || '???'
    const res = tutorMath([{role: 'user', content: r.variant}], 'vi', 'solve', 'ask')
    const ans = res.fallback || ''
    gTotal++
    if (!ans) { gNoAns++; continue }
    const exp = expected[rid]
    if (exp !== '?' && exp !== undefined && matches(ans,exp)) gCorrect++
  }
  console.log(`Nhom ${g} (${rows.length} cau): ${gCorrect} dung, ${gNoAns} khong co da`)
}


