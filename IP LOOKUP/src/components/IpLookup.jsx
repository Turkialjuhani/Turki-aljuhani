import { useState } from 'react'

const initialIp = '8.8.8.8'

function readValue(object, paths) {
  for (const path of paths) {
    const value = path.split('.').reduce((current, key) => current?.[key], object)
    if (value !== undefined && value !== null && value !== '') return value
  }
  return 'غير متوفر'
}

function IpLookup() {
  const [ip, setIp] = useState(initialIp)
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (event) => {
    event.preventDefault()
    const requestedIp = ip.trim()

    if (!requestedIp) {
      setError('يرجى إدخال عنوان IP أولًا.')
      setResult(null)
      return
    }

    setLoading(true)
    setError('')
    setResult(null)

    try {
      const response = await fetch(`https://api.ipapi.is/?q=${encodeURIComponent(requestedIp)}`)
      if (!response.ok) throw new Error('تعذر الوصول إلى خدمة الاستعلام.')

      const data = await response.json()
      if (data.success === false || data.error) {
        throw new Error(data.error?.message || data.message || 'تعذر العثور على بيانات هذا العنوان.')
      }
      setResult(data)
    } catch (requestError) {
      setError(requestError.message || 'حدث خطأ غير متوقع. يرجى المحاولة لاحقًا.')
    } finally {
      setLoading(false)
    }
  }

  const fields = result && [
    ['عنوان IP', readValue(result, ['ip', 'query'])],
    ['الدولة', readValue(result, ['location.country', 'country', 'country_name', 'cc'])],
    ['المدينة', readValue(result, ['location.city', 'city'])],
    ['المنطقة', readValue(result, ['location.state', 'location.region', 'region'])],
    ['ASN', readValue(result, ['asn.asn', 'asn', 'network.asn', 'asn_num'])],
    ['مزود الخدمة', readValue(result, ['company.name', 'company_name', 'isp.name', 'isp', 'asn.org', 'asn_org'])],
    ['الإحداثيات', (() => {
      const latitude = readValue(result, ['location.latitude', 'latitude', 'lat'])
      const longitude = readValue(result, ['location.longitude', 'longitude', 'lon'])
      return latitude === 'غير متوفر' || longitude === 'غير متوفر' ? 'غير متوفر' : `${latitude}, ${longitude}`
    })()],
  ]

  return (
    <section className="container" id="ip-lookup" aria-labelledby="lookup-title">
      <div className="lookup-panel mx-auto">
        <div className="text-center mb-4">
          <h1 id="lookup-title" className="display-6 fw-bold mt-2">استعلام عن عنوان IP</h1>
          <p className="text-secondary mb-0">اكتشف معلومات الموقع والشبكة لأي عنوان IPv4 أو IPv6.</p>
        </div>

        <form onSubmit={handleSubmit} className="input-group input-group-lg lookup-form" noValidate>
          <input
            className="form-control"
            type="text"
            dir="ltr"
            value={ip}
            onChange={(event) => setIp(event.target.value)}
            placeholder="مثال: 8.8.8.8"
            aria-label="عنوان IP"
          />
          <button className="btn lookup-button px-4" type="submit" disabled={loading}>
            {loading ? <><span className="spinner-border spinner-border-sm ms-2" aria-hidden="true" /> جارٍ الاستعلام</> : 'استعلام'}
          </button>
        </form>

        {error && <div className="alert alert-danger mt-4 mb-0" role="alert">{error}</div>}

        {result && (
          <article className="card result-card border-0 shadow-sm mt-4" aria-live="polite">
            <div className="card-header bg-white border-bottom-0 pt-4 px-4">
              <h2 className="h5 fw-bold mb-0">نتيجة الاستعلام</h2>
            </div>
            <div className="card-body p-4 pt-3">
              <div className="row g-3">
                {fields.map(([label, value]) => (
                  <div className="col-12 col-md-6" key={label}>
                    <div className="result-item h-100">
                      <span className="result-label">{label}</span>
                      <strong className="result-value" dir={label === 'عنوان IP' || label === 'الإحداثيات' ? 'ltr' : 'auto'}>{String(value)}</strong>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </article>
        )}
      </div>
    </section>
  )
}

export default IpLookup
