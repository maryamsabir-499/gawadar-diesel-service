export const details = {
  'Engine change': [['Fault diagnosis and estimate', 'تشخيص العطل وتقدير التكلفة'], ['Old engine removal', 'فك المحرك القديم'], ['Replacement engine fitting', 'تركيب المحرك البديل'], ['Test drive and leak check', 'تجربة القيادة وفحص التسريب']],
  'Vehicle repair': [['Inspection on the lift', 'الفحص على الرافعة'], ['Suspension and underbody work', 'إصلاح نظام التعليق وأسفل المركبة'], ['Brake repair', 'إصلاح الفرامل'], ['Final quality check', 'فحص الجودة النهائي']],
  'Oil change': [['Drain old oil', 'تصريف الزيت القديم'], ['New oil filter', 'تغيير فلتر الزيت'], ['Fresh oil refill', 'تعبئة زيت جديد'], ['Leak check', 'فحص التسريب']],
  'Diesel injectors': [['Pressure test', 'فحص الضغط'], ['Injector cleaning', 'تنظيف البخاخات'], ['Replacement if needed', 'الاستبدال عند الحاجة'], ['Calibration', 'المعايرة']],
  'Truck service': [['Computer scan', 'الفحص بالكمبيوتر'], ['Brake check', 'فحص الفرامل'], ['Engine check', 'فحص المحرك'], ['Service report', 'تقرير الخدمة']],
}

export const slug = (name) => name.toLowerCase().replaceAll(' ', '-')

const photos = import.meta.glob('./assets/services/*.jpg', { eager: true, import: 'default' })
export const photoFor = (name) => photos[`./assets/services/${slug(name)}.jpg`]

export const bookLink = (name) =>
  `https://wa.me/96895137196?text=${encodeURIComponent(`Hello GDS, I want to book: ${name}`)}`