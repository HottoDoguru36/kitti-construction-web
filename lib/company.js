export const COMPANY = {
  name: 'Kitti Construction',
  phone: '085-814-5434',
  phoneHref: 'tel:+66858145434',
  contactPerson: 'คุณสอง',
  email: 'kitticonstruction1624@gmail.com',
  address: '2/2 พหลโยธิน 54/1 แยก 8-4 แขวงคลองถนน เขตสายไหม กรุงเทพฯ 10220',
  facebook: 'https://www.facebook.com/profile.php?id=100057677932751',
}

// Folder names double as titles; this tidies the ones that contain typos.
export function displayName(name) {
  return name.replace(/อพาร์ตเม้น(?!ต์)/g, 'อพาร์ตเมนต์').replace(/เเ/g, 'แ')
}

// "Cozy Living (บ้านขนาดเล็ก)" -> { name: 'Cozy Living', kind: 'บ้านขนาดเล็ก' }
export function splitCategory(folder) {
  const match = displayName(folder).match(/^(.*?)\s*\((.*)\)$/)
  return match ? { name: match[1], kind: match[2] } : { name: displayName(folder), kind: '' }
}
