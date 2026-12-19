import {brandKeys,types} from '@/constants/catalog'
import {groups} from '@/constants/groups'

export function listQuery(raw: unknown) {
 const clean = new URLSearchParams()
 if(typeof raw !== 'string') return ''
 for(const [key,value] of new URLSearchParams(raw)){
  if(key==='brand' && brandKeys.some(b=>b.toLowerCase()===value) ||
     key==='type' && types.some(t=>t===value)) clean.append(key,value)
  if(key==='group' && groups.some(g=>g.id===value) ||
     key==='q' && value.trim() ||
     key==='page' && /^[1-9][0-9]*$/.test(value)) clean.set(key,value)
 }
 return clean.toString()
}
