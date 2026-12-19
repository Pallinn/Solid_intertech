import next from '@next/eslint-plugin-next'
import tseslint from 'typescript-eslint'
export default [{
 files:['src/**/*.{ts,tsx}','tests/**/*.{js,cjs}'],
 languageOptions:{parser:tseslint.parser},
 plugins:{'@next/next':next,'@typescript-eslint':tseslint.plugin},
 rules:{...next.configs.recommended.rules,'@next/next/no-img-element':'off','no-debugger':'error','no-duplicate-imports':'warn','no-unreachable':'error','no-constant-condition':'error','no-dupe-keys':'error','@typescript-eslint/no-explicit-any':'warn','@typescript-eslint/no-unused-vars':['warn',{args:'none'}]}
}, {
 // App Router supplies the global font link in the root layout.
 files:['src/app/layout.tsx'],rules:{'@next/next/no-page-custom-font':'off'}
}]
