import {cookies} from 'next/headers'
import {translator} from './language'
export async function language(){
 return (await cookies()).get('solid-lang')?.value==='en'?'en':'th'
}
export async function getTranslator(){return translator(await language())}
