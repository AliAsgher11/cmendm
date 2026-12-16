export interface Tool {
  slug: string; // '' = homepage
  from: string; to: string; fromName: string; toName: string;
  factor: number; formula: string; reverse: string;
  keyword: string; title: string; description: string; h1: string;
  intro: string; what: string; example: [number, string];
  values: number[]; faqs: { q: string; a: string }[];
}
const V = [0.1,0.5,1,2,5,10,15,20,25,30,40,50,60,80,100,150,200,500,1000];
const plural = (n: string) => n === 'Foot' ? 'feet' : n === 'Inch' ? 'inches' : `${n.toLowerCase()}s`;
// Title/heading capitalisation only (e.g. "Cm to Dm"); keyword/body/formula unit symbols stay lowercase SI (cm, dm).
export const titleCaseKeyword = (kw: string) => kw.split(' ').map(w => w === 'to' ? w : w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
function mk(t: Partial<Tool> & Pick<Tool,'slug'|'from'|'to'|'fromName'|'toName'|'factor'|'formula'|'reverse'>): Tool {
  const kw = t.keyword ?? `${t.from} to ${t.to}`;
  const name = `${t.fromName} to ${t.toName}`;
  return {
    keyword: kw,
    title: t.slug==='' ? 'Cm to Dm Converter - Centimeters to Decimeters Online' : `${name} Converter (${titleCaseKeyword(kw)}) | Cmendm`,
    description: `Free ${kw} converter: convert ${plural(t.fromName)} to ${plural(t.toName)} instantly with the exact formula, a ${kw} conversion table and worked examples.`,
    h1: t.slug==='' ? 'Cmendm — Centimeter to Decimeter Converter' : `${name} Converter`,
    intro: `Convert ${plural(t.fromName)} (${t.from}) to ${plural(t.toName)} (${t.to}) instantly. This free ${kw} calculator uses the exact defined relationship between the units, so every result is precise.`,
    what: `The ${t.fromName.toLowerCase()} (${t.from}) and the ${t.toName.toLowerCase()} (${t.to}) are both metric units in the International System of Units (SI), built on the meter. Because the metric system works in powers of ten, converting ${kw} is a simple multiplication or division — move the decimal point and the answer is exact.`,
    example: [25, ''],
    values: V,
    faqs: [
      { q: `How do I convert ${kw}?`, a: `Use the formula ${t.formula}. For example, 25 ${t.from} = ${fmt(25*t.factor)} ${t.to}. Enter any value in the calculator above and the ${kw} result updates instantly.` },
      { q: `What is the ${kw} conversion factor?`, a: `1 ${t.from} = ${fmt(t.factor)} ${t.to}. Multiply a value in ${t.from} by ${fmt(t.factor)} to get ${t.to}, exactly, because both units are defined from the SI meter.` },
      { q: `How do I convert ${t.to} back to ${t.from}?`, a: `Reverse the formula: ${t.reverse}. The swap button in the calculator switches the direction for you.` },
    ],
    ...t,
  } as Tool;
}
export function fmt(n:number){ return String(Math.round(n*1e10)/1e10); }

export const tools: Tool[] = [
  mk({slug:'',from:'cm',to:'dm',fromName:'Centimeter',toName:'Decimeter',factor:0.1,formula:'dm = cm ÷ 10',reverse:'cm = dm × 10',
    description:'Free cm to dm converter: convert centimeters to decimeters instantly. 1 dm = 10 cm, so dm = cm ÷ 10. Includes a cm dm conversion table and examples.',
    intro:'Convert centimeters (cm) to decimeters (dm) instantly. How many cm in a dm? Exactly 10 — one decimeter equals ten centimeters in the metric system, so this cm to dm calculator simply divides by 10.',
    what:'Centimeter to decimeter conversion changes a length from centimeters (cm), one hundredth of a meter, to decimeters (dm), one tenth of a meter. Both are SI metric units of length. Since 1 dm = 10 cm = 100 mm = 0.1 m, a centimeter value divided by 10 gives the exact decimeter value: 25 cm = 2.5 dm, and 100 cm = 10 dm = 1 meter.',
    faqs:[
      {q:'How many cm in a dm?',a:'There are exactly 10 cm in 1 dm. One decimeter is one tenth of a meter and one centimeter is one hundredth of a meter, so 1 dm = 10 cm with no approximation.'},
      {q:'How many decimeters are in 1 centimeter?',a:'1 centimeter equals 0.1 decimeters. Divide centimeters by 10: 1 cm ÷ 10 = 0.1 dm, and 25 cm ÷ 10 = 2.5 dm.'},
      {q:'What is 1 dm to cm?',a:'1 dm to cm is 10 cm. To convert decimeters back to centimeters, multiply by 10 — for example 3.5 dm × 10 = 35 cm.'},
      {q:'How do I convert cm to dm quickly?',a:'Move the decimal point one place to the left, which is the same as dividing by 10. For example, 47 cm becomes 4.7 dm and 8 cm becomes 0.8 dm.'},
    ]}),
  mk({slug:'dm-to-cm',from:'dm',to:'cm',fromName:'Decimeter',toName:'Centimeter',factor:10,formula:'cm = dm × 10',reverse:'dm = cm ÷ 10'}),
  mk({slug:'cm-to-meters',from:'cm',to:'m',fromName:'Centimeter',toName:'Meter',factor:0.01,formula:'m = cm ÷ 100',reverse:'cm = m × 100'}),
  mk({slug:'cm-to-millimeters',from:'cm',to:'mm',fromName:'Centimeter',toName:'Millimeter',factor:10,formula:'mm = cm × 10',reverse:'cm = mm ÷ 10'}),
  mk({slug:'dm-to-meters',from:'dm',to:'m',fromName:'Decimeter',toName:'Meter',factor:0.1,formula:'m = dm ÷ 10',reverse:'dm = m × 10'}),
  mk({slug:'dm-to-millimeters',from:'dm',to:'mm',fromName:'Decimeter',toName:'Millimeter',factor:100,formula:'mm = dm × 100',reverse:'dm = mm ÷ 100'}),
  mk({slug:'meters-to-cm',from:'m',to:'cm',fromName:'Meter',toName:'Centimeter',factor:100,formula:'cm = m × 100',reverse:'m = cm ÷ 100'}),
  mk({slug:'mm-to-cm',from:'mm',to:'cm',fromName:'Millimeter',toName:'Centimeter',factor:0.1,formula:'cm = mm ÷ 10',reverse:'mm = cm × 10'}),
  mk({slug:'cm2-to-dm2',title:'Cm² to Dm² Converter | Square Cm to Dm | Cmendm',description:'Free cm² to dm² converter: square centimeters to square decimeters. 1 dm² = 100 cm², so dm² = cm² ÷ 100. Table and examples included.',from:'cm²',to:'dm²',fromName:'Square Centimeter',toName:'Square Decimeter',factor:0.01,formula:'dm² = cm² ÷ 100',reverse:'cm² = dm² × 100',
    what:'Square centimeter to square decimeter conversion is for area, so the length factor of 10 is squared: 1 dm² = 100 cm². Divide square centimeters by 100 to get square decimeters — for example 250 cm² = 2.5 dm².'}),
  mk({slug:'cm3-to-dm3',title:'Cm³ to Dm³ Converter | Cubic Cm to Dm | Cmendm',description:'Free cm³ to dm³ converter: cubic centimeters to cubic decimeters. 1 dm³ = 1000 cm³ = 1 liter. Table and examples included.',from:'cm³',to:'dm³',fromName:'Cubic Centimeter',toName:'Cubic Decimeter',factor:0.001,formula:'dm³ = cm³ ÷ 1000',reverse:'cm³ = dm³ × 1000',
    what:'Cubic centimeter to cubic decimeter conversion is for volume, so the length factor of 10 is cubed: 1 dm³ = 1000 cm³. Divide cubic centimeters by 1000 — for example 2500 cm³ = 2.5 dm³, which is also 2.5 liters.'}),
  mk({slug:'dm3-to-liters',from:'dm³',to:'L',fromName:'Cubic Decimeter',toName:'Liter',factor:1,formula:'L = dm³ × 1',reverse:'dm³ = L × 1',
    what:'One cubic decimeter is exactly one liter by definition in the metric system: 1 dm³ = 1 L = 1000 cm³ = 1000 mL. So a volume in dm³ has the same number in liters.'}),
  mk({slug:'cm-to-inches',from:'cm',to:'in',fromName:'Centimeter',toName:'Inch',factor:0.3937007874,formula:'in = cm ÷ 2.54',reverse:'cm = in × 2.54',what:'Centimeter to inch conversion is one of the most searched metric to imperial length conversions. One inch is exactly 2.54 centimeters by international definition, so divide centimeters by 2.54 to get inches.'}),
  mk({slug:'inches-to-cm',from:'in',to:'cm',fromName:'Inch',toName:'Centimeter',factor:2.54,formula:'cm = in × 2.54',reverse:'in = cm ÷ 2.54',what:'Inch to centimeter conversion multiplies inches by exactly 2.54, the international inch definition used by NIST and the SI system. For example 10 inches equals 25.4 centimeters, which is 2.54 decimeters.'}),
  mk({slug:'dm-to-inches',keyword:'dm to inches',from:'dm',to:'in',fromName:'Decimeter',toName:'Inch',factor:3.937007874,formula:'in = dm × 10 ÷ 2.54',reverse:'dm = in × 2.54 ÷ 10',what:'Decimeter to inch conversion bridges the metric and imperial systems: 1 dm is exactly 10 cm and 1 inch is exactly 2.54 cm by international definition (NIST), so 1 dm = 10 ÷ 2.54 = 3.937007874 inches. For example, 2.5 dm = 25 cm ≈ 9.8425 inches.'}),
  mk({slug:'inches-to-dm',keyword:'inches to dm',from:'in',to:'dm',fromName:'Inch',toName:'Decimeter',factor:0.254,formula:'dm = in × 0.254',reverse:'in = dm ÷ 0.254',what:'Inch to decimeter conversion uses the exact international inch: 1 inch = 2.54 cm, and since 10 cm make 1 dm, one inch is exactly 0.254 dm. Multiply inches by 0.254 — for example 10 inches = 2.54 dm = 25.4 cm.'}),
  mk({slug:'cm-to-feet',keyword:'cm to feet',from:'cm',to:'ft',fromName:'Centimeter',toName:'Foot',factor:0.03280839895,formula:'ft = cm ÷ 30.48',reverse:'cm = ft × 30.48',what:'Centimeter to feet conversion is widely used for height and room measurements. One foot is exactly 12 inches and one inch is exactly 2.54 cm, so 1 ft = 30.48 cm exactly. Divide centimeters by 30.48 — for example 170 cm ≈ 5.577 ft, which is about 5 feet 7 inches.'}),
  mk({slug:'feet-to-cm',keyword:'feet to cm',from:'ft',to:'cm',fromName:'Foot',toName:'Centimeter',factor:30.48,formula:'cm = ft × 30.48',reverse:'ft = cm ÷ 30.48',what:'Feet to centimeter conversion multiplies feet by exactly 30.48, because 1 foot = 12 inches and 1 inch = 2.54 cm by international definition. For example, 5 feet = 152.4 cm = 15.24 dm, and 6 feet = 182.88 cm.'}),
  mk({slug:'meters-to-dm',from:'m',to:'dm',fromName:'Meter',toName:'Decimeter',factor:10,formula:'dm = m × 10',reverse:'m = dm ÷ 10',what:'Meter to decimeter conversion moves one step down the SI metric ladder: 1 meter = 10 decimeters = 100 centimeters = 1000 millimeters. Multiply meters by 10 — for example 1.8 m = 18 dm = 180 cm.'}),
  mk({slug:'mm-to-dm',from:'mm',to:'dm',fromName:'Millimeter',toName:'Decimeter',factor:0.01,formula:'dm = mm ÷ 100',reverse:'mm = dm × 100',what:'Millimeter to decimeter conversion moves two steps up the SI metric ladder: 1 dm = 10 cm = 100 mm, so divide millimeters by 100. For example, 250 mm = 2.5 dm = 25 cm = 0.25 m.'}),
  mk({slug:'cm-to-yards',keyword:'cm to yards',from:'cm',to:'yd',fromName:'Centimeter',toName:'Yard',factor:0.01093613298,formula:'yd = cm ÷ 91.44',reverse:'cm = yd × 91.44',what:'Centimeter to yard conversion is used for fabric, sports fields and land measurement. One yard is exactly 3 feet = 36 inches = 91.44 cm (0.9144 m) by international definition, so divide centimeters by 91.44 — for example 100 cm ≈ 1.0936 yards.'}),
  mk({slug:'yards-to-cm',keyword:'yards to cm',from:'yd',to:'cm',fromName:'Yard',toName:'Centimeter',factor:91.44,formula:'cm = yd × 91.44',reverse:'yd = cm ÷ 91.44',what:'Yard to centimeter conversion multiplies yards by exactly 91.44, because 1 yard = 3 feet = 36 inches and 1 inch = 2.54 cm. For example, 2 yards = 182.88 cm = 18.288 dm = 1.8288 m.'}),
  mk({slug:'dm2-to-cm2',title:'Dm² to Cm² Converter | Square Dm to Cm | Cmendm',description:'Free dm² to cm² converter: square decimeters to square centimeters. 1 dm² = 100 cm², so cm² = dm² × 100. Table and examples included.',from:'dm²',to:'cm²',fromName:'Square Decimeter',toName:'Square Centimeter',factor:100,formula:'cm² = dm² × 100',reverse:'dm² = cm² ÷ 100',
    what:'Square decimeter to square centimeter conversion is for area, so the length factor of 10 between dm and cm is squared: 1 dm² = 100 cm². Multiply square decimeters by 100 — for example 2.5 dm² = 250 cm².'}),
  mk({slug:'m2-to-dm2',title:'M² to Dm² Converter | Square M to Dm | Cmendm',description:'Free m² to dm² converter: square meters to square decimeters. 1 m² = 100 dm², so dm² = m² × 100. Table and examples included.',from:'m²',to:'dm²',fromName:'Square Meter',toName:'Square Decimeter',factor:100,formula:'dm² = m² × 100',reverse:'m² = dm² ÷ 100',
    what:'Square meter to square decimeter conversion is for area: since 1 m = 10 dm, the area factor is 10 squared, so 1 m² = 100 dm² = 10,000 cm². Multiply square meters by 100 — for example 1.5 m² = 150 dm².'}),
  mk({slug:'dm2-to-m2',title:'Dm² to M² Converter | Square Dm to M | Cmendm',description:'Free dm² to m² converter: square decimeters to square meters. 1 m² = 100 dm², so m² = dm² ÷ 100. Table and examples included.',from:'dm²',to:'m²',fromName:'Square Decimeter',toName:'Square Meter',factor:0.01,formula:'m² = dm² ÷ 100',reverse:'dm² = m² × 100',
    what:'Square decimeter to square meter conversion is for area: since 10 dm make 1 m, the area factor is 100, so 1 dm² = 0.01 m². Divide square decimeters by 100 — for example 250 dm² = 2.5 m².'}),
  mk({slug:'liters-to-dm3',keyword:'liters to dm³',from:'L',to:'dm³',fromName:'Liter',toName:'Cubic Decimeter',factor:1,formula:'dm³ = L × 1',reverse:'L = dm³ × 1',
    what:'One liter is exactly one cubic decimeter by definition in the metric system: 1 L = 1 dm³ = 1000 cm³ = 1000 mL. So a volume in liters has the same number in dm³, which makes liters to dm³ conversion instant.'}),
  mk({slug:'cm3-to-liters',keyword:'cm³ to liters',from:'cm³',to:'L',fromName:'Cubic Centimeter',toName:'Liter',factor:0.001,formula:'L = cm³ ÷ 1000',reverse:'cm³ = L × 1000',
    what:'Cubic centimeter to liter conversion is a core metric volume conversion: 1 liter = 1 dm³ = 1000 cm³, and 1 cm³ is also exactly 1 milliliter (mL). Divide cubic centimeters by 1000 — for example 2500 cm³ = 2.5 liters.'}),
  mk({slug:'liters-to-cm3',keyword:'liters to cm³',from:'L',to:'cm³',fromName:'Liter',toName:'Cubic Centimeter',factor:1000,formula:'cm³ = L × 1000',reverse:'L = cm³ ÷ 1000',
    what:'Liter to cubic centimeter conversion multiplies liters by exactly 1000, because 1 L = 1 dm³ = 1000 cm³ = 1000 mL in the metric system. For example, 2.5 liters = 2500 cm³, the same volume as 2.5 dm³.'}),
];
export const toolPath = (t:Tool)=> t.slug==='' ? '/' : `/${t.slug}/`;
export const faqsFor=(t:Tool)=>{const extra=[
 {q:`How many ${t.to} are in 1 ${t.from}?`,a:`1 ${t.from} equals ${fmt(t.factor)} ${t.to}. Multiply any ${t.from} value by ${fmt(t.factor)} to convert ${t.keyword}.`},
 {q:`How do I convert ${t.from} to ${t.to}?`,a:`Use the formula ${t.formula}. For example, 10 ${t.from} = ${fmt(10*t.factor)} ${t.to}.`},
 {q:`What is the ${t.keyword} formula?`,a:`The ${t.keyword} formula is ${t.formula}. The reverse formula is ${t.reverse}.`},
 {q:`How many ${t.from} are in 1 ${t.to}?`,a:`1 ${t.to} equals ${fmt(1/t.factor)} ${t.from}, using the reverse formula ${t.reverse}.`},
 {q:`Is the ${t.keyword} conversion exact?`,a:`Yes. The ${t.fromName.toLowerCase()} to ${t.toName.toLowerCase()} conversion uses an exact defined factor, so results need no approximation.`},
 {q:`What is 5 ${t.from} in ${t.to}?`,a:`5 ${t.from} equals ${fmt(5*t.factor)} ${t.to} (${t.formula}).`},
 {q:`What is 100 ${t.from} in ${t.to}?`,a:`100 ${t.from} equals ${fmt(100*t.factor)} ${t.to}. See the ${t.keyword} conversion table above for common values.`},
 {q:`Where is ${t.keyword} conversion used?`,a:`${t.fromName} to ${t.toName} conversion is used in school maths, cooking, science, engineering and everyday measurement where ${t.from} and ${t.to} appear together.`},
];const seen=new Set(t.faqs.map(f=>f.q.toLowerCase()));return [...t.faqs,...extra.filter(f=>!seen.has(f.q.toLowerCase()))].slice(0,10);};

