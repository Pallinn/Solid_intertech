import dictionary from '@/constants/en.json'
export type Language = 'th' | 'en'
export function translator(lang:Language){
 return (text:string,english?:string)=>{
  if(lang==='th')return text
  const key=text.trim() as keyof typeof dictionary
  return english ?? (Object.hasOwn(dictionary,key)?text.replace(key,dictionary[key]):text)
 }
}
