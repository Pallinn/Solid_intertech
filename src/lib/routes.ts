import {data,posts} from '@/constants/content'
export const details=data.map(({slug,en,th,text,info,img},i)=>({
 slug,name:en,title:th,text,info,image:'/'+img+'.jpg',next:'/'+data[(i+1)%data.length].slug
}))
export const stories=posts.slice(1)
