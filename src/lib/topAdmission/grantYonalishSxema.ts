import { z } from 'astro/zod';
import { faktSxema, grantYonalishSxema } from './sxema.ts';
const slug = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
export function internationalGrantSchema(countryRef: z.ZodType = slug) {
  return z.strictObject({slug,nom:z.string().min(1),homiy:faktSxema(z.string()),yonalishlar:z.array(grantYonalishSxema(countryRef)).min(1)}).superRefine((g,c)=>{
    if(new Set(g.yonalishlar.map(r=>r.slug)).size!==g.yonalishlar.length)c.addIssue({code:'custom',path:['yonalishlar'],message:'Route slugs must be unique'});
  });
}
