import { useState } from 'react'

export default function ContactForm() {
  const [status, setStatus] = useState({ state: 'idle', message: '' })
  const sending = status.state === 'sending'

  const handleSubmit = async (e) => {
    e.preventDefault()
    const form = e.currentTarget
    setStatus({ state: 'sending', message: '' })

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      })

      if (res.ok) {
        form.reset()
        setStatus({ state: 'sent', message: 'ส่งข้อความเรียบร้อย ทีมงานจะติดต่อกลับโดยเร็วที่สุด' })
      } else {
        const data = await res.json().catch(() => ({}))
        setStatus({ state: 'error', message: data.message || 'ส่งข้อความไม่สำเร็จ กรุณาลองใหม่อีกครั้ง' })
      }
    } catch {
      setStatus({
        state: 'error',
        message: 'ไม่สามารถเชื่อมต่อได้ กรุณาตรวจสอบอินเทอร์เน็ตแล้วลองใหม่อีกครั้ง',
      })
    }
  }

  return (
    <form onSubmit={handleSubmit} className="relative grid gap-5 bg-white p-6 text-ink sm:p-10">
      <input
        type="text"
        name="honeypot"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="pointer-events-none absolute left-[-9999px] h-0 w-0 opacity-0"
      />
      <div>
        <label htmlFor="name" className="mb-2 block font-medium">ชื่อ-นามสกุล</label>
        <input id="name" name="name" autoComplete="name" maxLength={80} required className="field" />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="phone" className="mb-2 block font-medium">เบอร์ติดต่อ</label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" required className="field" />
        </div>
        <div>
          <label htmlFor="email" className="mb-2 block font-medium">อีเมล</label>
          <input id="email" name="email" type="email" autoComplete="email" required className="field" />
        </div>
      </div>
      <div>
        <label htmlFor="message" className="mb-2 block font-medium">รายละเอียดโครงการ</label>
        <textarea
          id="message"
          name="message"
          rows="5"
          minLength={10}
          maxLength={2000}
          required
          placeholder="เช่น ขนาดที่ดิน จำนวนห้อง งบประมาณ และทำเลที่จะสร้าง"
          className="field placeholder:text-ink-soft"
        />
      </div>
      <button type="submit" disabled={sending} className="btn-primary disabled:opacity-60 sm:justify-self-start">
        {sending ? 'กำลังส่ง...' : 'ส่งข้อความ'}
      </button>
      <p role="status" className={`font-medium empty:hidden ${status.state === 'error' ? 'text-red-700' : 'text-emerald-700'}`}>
        {status.message}
      </p>
    </form>
  )
}
