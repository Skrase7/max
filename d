[1mdiff --git a/apps/web/app/ui-kit/page.tsx b/apps/web/app/ui-kit/page.tsx[m
[1mindex d9b10e5..7b61f7b 100644[m
[1m--- a/apps/web/app/ui-kit/page.tsx[m
[1m+++ b/apps/web/app/ui-kit/page.tsx[m
[36m@@ -1,53 +1,21 @@[m
 'use client';[m
 // Страница для просмотра компонентов UI kit.[m
[31m-import { Accordion, Button, Select, Tabs } from "@repo/ui";[m
[31m-import {[m
[31m-  accordionOptions,[m
[31m-  selectOptions,[m
[31m-  tabOptions,[m
[31m-  triangleIcon,[m
[31m-} from "./mocks";[m
[31m-[m
[31m-const StarIcon = () => ([m
[31m-  <svg width='16' height='16' viewBox='0 0 16 16' fill='currentColor' aria-hidden>[m
[31m-    <path d='M8 1.5l1.9 3.9 4.3.6-3.1 3 .7 4.3L8 11.3l-3.8 2 .7-4.3-3.1-3 4.3-.6L8 1.5z' />[m
[31m-  </svg>[m
[31m-);[m
[31m-[m
[31m-const DeleteIcon = () => ([m
[31m-  <svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth='1.5' stroke='currentColor' className='size-6'>[m
[31m-    <path[m
[31m-      strokeLinecap='round'[m
[31m-      strokeLinejoin='round'[m
[31m-      d='m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0'[m
[31m-    />[m
[31m-  </svg>[m
[31m-);[m
[32m+[m[32mimport { Accordion, AddIcon, Button, DeleteIcon, IconButton, SearchIcon, Select, StarIcon, Tabs } from '@repo/ui';[m
[32m+[m[32mimport { accordionOptions, selectOptions, tabOptions, triangleIcon } from './mocks';[m
 [m
 const UiKitPage = () => {[m
   return ([m
[31m-    <main style={{ maxWidth: 480, padding: 24, display: "grid", gap: 32 }}>[m
[31m-      <Tabs options={tabOptions} aria-label="Разделы задачи" />[m
[31m-      <Tabs[m
[31m-        options={tabOptions}[m
[31m-        variant="segmented"[m
[31m-        size="sm"[m
[31m-        fullWidth[m
[31m-        aria-label="Разделы (переключатель)"[m
[31m-      />[m
[31m-      <Accordion options={accordionOptions} defaultValue={["description"]} />[m
[31m-      <Accordion[m
[31m-        options={accordionOptions}[m
[31m-        size="sm"[m
[31m-        chevronIcon={triangleIcon}[m
[31m-        multiple[m
[31m-      />[m
[31m-      <Accordion options={accordionOptions} size="lg" />[m
[32m+[m[32m    <main style={{ maxWidth: 480, padding: 24, display: 'grid', gap: 32 }}>[m
[32m+[m[32m      <Tabs options={tabOptions} aria-label='Разделы задачи' />[m
[32m+[m[32m      <Tabs options={tabOptions} variant='segmented' size='sm' fullWidth aria-label='Разделы (переключатель)' />[m
[32m+[m[32m      <Accordion options={accordionOptions} defaultValue={['description']} />[m
[32m+[m[32m      <Accordion options={accordionOptions} size='sm' chevronIcon={triangleIcon} multiple />[m
[32m+[m[32m      <Accordion options={accordionOptions} size='lg' />[m
       <Select[m
[31m-        label="Статус"[m
[32m+[m[32m        label='Статус'[m
         options={selectOptions}[m
[31m-        renderOption={(o) => ([m
[31m-          <span style={{ display: "flex", alignItems: "center", gap: 8 }}>[m
[32m+[m[32m        renderOption={o => ([m
[32m+[m[32m          <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>[m
             {o.icon}[m
             <span style={{ display: 'grid' }}>[m
               {o.label}[m
[36m@@ -58,12 +26,16 @@[m [mconst UiKitPage = () => {[m
       />[m
       <section style={{ marginTop: 10, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 5 }}>[m
         <Button>Принять</Button>[m
[31m-        <Button variant='secondary' size='s' rightIcon={<DeleteIcon />}>[m
[32m+[m[32m        <Button variant='secondary' size='s' rightIcon={DeleteIcon}>[m
           Удалитьььььььььььььььььььььььььь[m
         </Button>[m
[31m-        <Button variant='ghost' size='l' leftIcon={<StarIcon />} rightIcon={<StarIcon />}>[m
[32m+[m[32m        <Button variant='ghost' size='l' leftIcon={StarIcon} rightIcon={StarIcon}>[m
           Избранное[m
         </Button>[m
[32m+[m[32m        <IconButton icon={DeleteIcon} aria-label='delete' />[m
[32m+[m[32m        <IconButton variant='secondary' size='s' icon={StarIcon} aria-label='favorite' />[m
[32m+[m[32m        <IconButton variant='ghost' size='l' icon={SearchIcon} aria-label='search' />[m
[32m+[m[32m        <IconButton icon={AddIcon} aria-label='add' disabled />[m
       </section>[m
     </main>[m
   );[m
[1mdiff --git a/packages/ui/src/components/button/button.module.scss b/packages/ui/src/components/button/button.module.scss[m
[1mindex 5a8cb49..e4c3c5c 100644[m
[1m--- a/packages/ui/src/components/button/button.module.scss[m
[1m+++ b/packages/ui/src/components/button/button.module.scss[m
[36m@@ -9,13 +9,21 @@[m
   border: 0;[m
   font-family: inherit;[m
 [m
[32m+[m[32m  &:enabled:hover {[m
[32m+[m[32m      filter: brightness(0.96);[m
[32m+[m[32m    }[m
[32m+[m
   &:disabled {[m
     cursor: not-allowed;[m
     opacity: 0.5;[m
   }[m
 [m
[32m+[m[32m  &:enabled {[m
[32m+[m[32m    cursor: pointer[m
[32m+[m[32m  }[m
[32m+[m
   &:enabled:active {[m
[31m-    scale: 0.99;[m
[32m+[m[32m    scale: 0.97;[m
   }[m
 [m
   &.primary {[m
[36m@@ -23,7 +31,6 @@[m
     color: var(--background, #F6F3F6);[m
     &:enabled:hover {[m
         box-shadow: 0 0 8px color-mix(in srgb, var(--primary, #5C3B61) 20%, transparent);[m
[31m-        ;[m
       }[m
   }[m
 [m
[1mdiff --git a/packages/ui/src/components/button/index.ts b/packages/ui/src/components/button/index.ts[m
[1mindex 398a3c5..2b28f14 100644[m
[1m--- a/packages/ui/src/components/button/index.ts[m
[1m+++ b/packages/ui/src/components/button/index.ts[m
[36m@@ -1 +1,2 @@[m
[31m-export { Button } from "./button";[m
[32m+[m[32mexport { Button } from './button';[m
[32m+[m[32mexport type { ButtonProps } from './types';[m
[1mdiff --git a/packages/ui/src/components/index.ts b/packages/ui/src/components/index.ts[m
[1mindex 9ba8887..5ee17b4 100644[m
[1m--- a/packages/ui/src/components/index.ts[m
[1m+++ b/packages/ui/src/components/index.ts[m
[36m@@ -1,13 +1,13 @@[m
[31m-export { Button } from "./button";[m
[31m-export { Text } from "./text";[m
[31m-export type { TextProps, TextVariant } from "./text";[m
[31m-export { Select } from "./select";[m
[31m-export type { SelectProps, SelectOption } from "./select";[m
[31m-export { Tabs } from "./tabs";[m
[31m-export type { TabsProps, TabsOption, TabsVariant, TabsSize } from "./tabs";[m
[31m-export { Accordion } from "./accordion";[m
[31m-export type {[m
[31m-  AccordionProps,[m
[31m-  AccordionOption,[m
[31m-  AccordionSize,[m
[31m-} from "./accordion";[m
[32m+[m[32mexport { Button } from './button';[m
[32m+[m[32mexport type { ButtonProps } from './button';[m
[32m+[m[32mexport { IconButton } from './icon-button';[m
[32m+[m[32mexport type { IconButtonProps } from './icon-button';[m
[32m+[m[32mexport { Text } from './text';[m
[32m+[m[32mexport type { TextProps, TextVariant } from './text';[m
[32m+[m[32mexport { Select } from './select';[m
[32m+[m[32mexport type { SelectProps, SelectOption } from './select';[m
[32m+[m[32mexport { Tabs } from './tabs';[m
[32m+[m[32mexport type { TabsProps, TabsOption, TabsVariant, TabsSize } from './tabs';[m
[32m+[m[32mexport { Accordion } from './accordion';[m
[32m+[m[32mexport type { AccordionProps, AccordionOption, AccordionSize } from './accordion';[m
[32m+[m[32mexport * from './icons';[m
