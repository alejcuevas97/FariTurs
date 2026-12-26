import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Check, MapPin, MessageCircle } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { siteConfig, type Language } from '../../config/site'
import { trackEvent } from '../../lib/analytics'
import type { Dictionary } from '../../i18n/types'
type FormValues = {
  pickup: string
  destination: string
  date: string
  time: string
  passengers: string
  luggage: string
  service: string
  additional: string
}

type BookingProps = {
  language: Language
  copy: Dictionary
  initialDestination: string
  initialServiceIndex: number | null
  requestRevision: number
}

export default function BookingSection({ language, copy, initialDestination, initialServiceIndex, requestRevision }: BookingProps) {
  const [review, setReview] = useState<FormValues | null>(null)
  const schema = z.object({
    pickup: z.string().trim().min(1, copy.booking.errors.pickup),
    destination: z.string().trim().min(1, copy.booking.errors.destination),
    date: z.string().min(1, copy.booking.errors.date).refine((date) => date >= localDate(), copy.booking.errors.date),
    time: z.string().min(1, copy.booking.errors.time),
    passengers: z.string().min(1, copy.booking.errors.passengers).refine((value) => Number(value) >= 1 && Number(value) <= siteConfig.vehicle.capacity, copy.booking.errors.passengers),
    luggage: z.string(),
    service: z.string().min(1, copy.booking.errors.service),
    additional: z.string(),
  })
  const { register, handleSubmit, watch, reset, formState: { errors } } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { pickup: '', destination: initialDestination, date: '', time: '', passengers: '', luggage: '', service: initialServiceIndex === null ? '' : String(initialServiceIndex), additional: '' },
  })
  useEffect(() => {
    reset({
      pickup: '',
      destination: initialDestination,
      date: '',
      time: '',
      passengers: '',
      luggage: '',
      service: initialServiceIndex === null ? '' : String(initialServiceIndex),
      additional: '',
    })
  }, [initialDestination, initialServiceIndex, requestRevision, reset])
  const onSubmit = handleSubmit((values) => {
    trackEvent('trip_request_reviewed', {
      language,
      passengers: Number(values.passengers),
      service_index: Number(values.service),
    })
    setReview(values)
  })
  const selectedLuggage = watch('luggage')
  const selectedService = watch('service')
  const labels = copy.booking.fields
  const values = review ? [
    review.pickup,
    review.destination,
    review.date,
    review.time,
    review.passengers,
    review.luggage === '' ? '—' : copy.booking.luggageOptions[Number(review.luggage)],
    copy.booking.serviceTypes[Number(review.service)],
    review.additional || '—',
  ] : []

  function sendRequest() {
    if (!review) return
    const message = [
      copy.whatsapp.intro,
      '',
      ...copy.whatsapp.fields.map((label, index) => `${label}:\n${values[index] || '—'}`),
      '',
      copy.whatsapp.closing,
    ].join('\n')
    trackEvent('whatsapp_request_sent', {
      language,
      passengers: Number(review.passengers),
      service_index: Number(review.service),
      placement: 'booking_form',
    })
    window.open(`${siteConfig.contact.whatsappUrl}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer')
  }

  const errorText = (key: keyof typeof copy.booking.errors) => errors[key]?.message

  return (
    <section className="booking-section section-pad" id="booking" lang={language}>
      <div className="booking-orbit" aria-hidden="true" />
      <div className="booking-layout page-width">
        <motion.div className="booking-intro" {...reveal}>
          <span className="eyebrow eyebrow-light">{copy.booking.eyebrow}</span>
          <h2 className="display-heading">{copy.booking.title}</h2>
          <p>{copy.booking.intro}</p>
          <div className="booking-contact-note"><MessageCircle size={18} /><span>{copy.footer.request}</span></div>
        </motion.div>
        <motion.div className="booking-panel" {...reveal}>
          {!review ? (
            <form onSubmit={onSubmit} noValidate>
              <div className="form-grid">
                <Field label={copy.booking.pickup} error={errorText('pickup')} icon={<MapPin size={16} />}>
                  <input {...register('pickup')} autoComplete="off" placeholder={copy.booking.pickupPlaceholder} />
                </Field>
                <Field label={copy.booking.destination} error={errorText('destination')} icon={<MapPin size={16} />}>
                  <input {...register('destination')} autoComplete="off" placeholder={copy.booking.destinationPlaceholder} />
                </Field>
                <Field label={copy.booking.date} error={errorText('date')}>
                  <input {...register('date')} type="date" min={localDate()} />
                </Field>
                <Field label={copy.booking.time} error={errorText('time')}>
                  <input {...register('time')} type="time" />
                </Field>
                <Field label={copy.booking.passengers} error={errorText('passengers')}>
                  <select {...register('passengers')}>
                    <option value="">{copy.booking.passengersPlaceholder}</option>
                    {Array.from({ length: siteConfig.vehicle.capacity }, (_, index) => <option key={index + 1} value={index + 1}>{index + 1}</option>)}
                  </select>
                </Field>
                <Field label={copy.booking.luggage}>
                  <select {...register('luggage')} value={selectedLuggage}>
                    <option value="">{copy.booking.luggagePlaceholder}</option>
                    {copy.booking.luggageOptions.map((option, index) => <option key={option} value={index}>{option}</option>)}
                  </select>
                </Field>
                <Field label={copy.booking.service} error={errorText('service')} wide>
                  <select {...register('service')} value={selectedService}>
                    <option value="">{copy.booking.selectService}</option>
                    {copy.booking.serviceTypes.map((service, index) => <option key={service} value={index}>{service}</option>)}
                  </select>
                </Field>
                <Field label={copy.booking.additional} optional={copy.booking.optional} wide>
                  <textarea {...register('additional')} rows={3} placeholder={copy.booking.additionalPlaceholder} />
                </Field>
              </div>
              <button className="button button-gold form-submit" type="submit">{copy.booking.submit}<ArrowRight size={17} /></button>
            </form>
          ) : (
            <div className="review-panel">
              <div className="review-heading"><span className="review-check"><Check size={18} /></span><div><h3>{copy.booking.review}</h3><p>{copy.booking.reviewIntro}</p></div></div>
              <dl className="review-list">{labels.map((label, index) => <div key={label}><dt>{label}</dt><dd>{values[index] || '—'}</dd></div>)}</dl>
              <div className="review-actions">
                <button className="button button-outline-light" type="button" onClick={() => setReview(null)}><ArrowLeft size={16} />{copy.booking.edit}</button>
                <button className="button button-gold" type="button" onClick={sendRequest}>{copy.booking.send}<ArrowRight size={16} /></button>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  )
}

function Field({ label, error, icon, optional, wide, children }: {
  label: string
  error?: string
  icon?: React.ReactNode
  optional?: string
  wide?: boolean
  children: ReactNode
}) {
  return (
    <label className={`form-field${wide ? ' field-wide' : ''}${error ? ' has-error' : ''}`}>
      <span className="field-label">{icon}{label}{optional && <small> · {optional}</small>}</span>
      {children}
      {error && <span className="field-error" role="alert">{error}</span>}
    </label>
  )
}

const reveal = {
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.65, ease: 'easeOut' as const },
}

function localDate() {
  const date = new Date()
  const offset = date.getTimezoneOffset()
  return new Date(date.getTime() - offset * 60_000).toISOString().slice(0, 10)
}
