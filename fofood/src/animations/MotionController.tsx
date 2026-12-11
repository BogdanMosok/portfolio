import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useLocation, useNavigationType } from 'react-router-dom'

gsap.registerPlugin(useGSAP, ScrollTrigger, ScrollToPlugin)

const entranceSelector = [
  '.site-header',
  '.HeroCard__title',
  '.HeroCard__subtitle',
  '.herohome__subtitle',
  '.herohome__title',
  '.herohome__descr',
  '.herohome__btn-block',
  '.herohome__customers',
  '.herohome__download',
]

const revealGroups = [
  { trigger: '.homeavail__container', items: '.homeavail__explore, .homeavail__dmenu' },
  { trigger: '.homeavail__item', items: '.availproduct-card' },
  { trigger: '.homeabout__container', items: '.homeabout__left, .homeabout__right' },
  { trigger: '.homepopular__container', items: '.homepopular__subtitle, .homepopular__title' },
  { trigger: '.homepopular__menu-list', items: '.homepopular__menu-item' },
  { trigger: '.hometestimonials__container', items: '.hometestimonials__subtitle, .hometestimonials__title, .testimonials__card' },
  { trigger: '.homeblog__container', items: '.homeblog__subtitle, .homeblog__title' },
  { trigger: '.homeblog__list', items: '.homeblog__item' },
  { trigger: '.aboutus__container', items: '.aboutus__left, .aboutus__right' },
  { trigger: '.aboutvalues__list', items: '.aboutvalues__item' },
  { trigger: '.about-story__container', items: '.about-story__content, .about-story__media' },
  { trigger: '.aboutchefs__list', items: '.aboutchefs__item' },
  { trigger: '.abouttestimonials__container', items: '.abouttestimonials__subtitle, .abouttestimonials__title, .testimonials__card' },
  { trigger: '.shop-results', items: '.shop-categories, .shop-results__heading' },
  { trigger: '.shop-grid', items: '.shop-card' },
  { trigger: '.blog-page', items: '.blog-page > .shop-eyebrow, .blog-page > h1, .blog-page__popular' },
  { trigger: '.blog-grid', items: '.blog-card' },
  { trigger: '.detail-page', items: '.detail-page > *' },
  { trigger: '.article-page', items: '.article-page > *' },
  { trigger: '.cart-lines', items: '.cart-line' },
  { trigger: '.cart-page', items: '.cart-summary, .shop-empty' },
  { trigger: '.contact-page', items: '.contact-page > *' },
  { trigger: '.footer', items: '.footer__top, .footer__center, .footer__bottom' },
]

export default function MotionController() {
  const { pathname } = useLocation()
  const navigationType = useNavigationType()

  useGSAP(() => {
    if (navigationType !== 'POP') window.scrollTo(0, 0)
    const motionMedia = gsap.matchMedia()

    motionMedia.add('(prefers-reduced-motion: no-preference)', () => {
      const introTargets = entranceSelector.filter((selector) => document.querySelector(selector))
      if (introTargets.length) {
        gsap.from(introTargets, {
          autoAlpha: 0,
          y: 18,
          duration: 0.58,
          stagger: 0.075,
          ease: 'power2.out',
          clearProps: 'transform,opacity,visibility',
        })
      }

      const heroImage = document.querySelector('.herohome__right-img')
      if (heroImage) {
        gsap.from(heroImage, {
          autoAlpha: 0,
          x: 28,
          scale: 0.98,
          duration: 0.85,
          delay: 0.12,
          ease: 'power2.out',
          clearProps: 'transform,opacity,visibility',
        })
        gsap.to(heroImage, {
          y: -16,
          ease: 'none',
          scrollTrigger: { trigger: '.home__bg', start: 'top top', end: 'bottom top', scrub: 0.7 },
        })
      }

      revealGroups.forEach(({ trigger, items }) => {
        document.querySelectorAll(trigger).forEach((triggerElement) => {
          const targets = triggerElement.querySelectorAll(items)
          if (!targets.length) return

          gsap.from(targets, {
            autoAlpha: 0,
            y: 24,
            duration: 0.62,
            stagger: 0.09,
            ease: 'power2.out',
            clearProps: 'transform,opacity,visibility',
            scrollTrigger: { trigger: triggerElement, start: 'top 86%', once: true },
          })
        })
      })

      const hoverTargets = document.querySelectorAll<HTMLElement>(
        '.button, .shop-primary, .shop-secondary, .shop-card, .availproduct-card',
      )
      const hoverHandlers: Array<() => void> = []
      hoverTargets.forEach((element) => {
        const onEnter = () => gsap.to(element, { y: -4, duration: 0.22, ease: 'power2.out', overwrite: 'auto' })
        const onLeave = () => gsap.to(element, { y: 0, duration: 0.28, ease: 'power2.out', overwrite: 'auto' })
        element.addEventListener('pointerenter', onEnter)
        element.addEventListener('pointerleave', onLeave)
        hoverHandlers.push(() => {
          element.removeEventListener('pointerenter', onEnter)
          element.removeEventListener('pointerleave', onLeave)
          gsap.killTweensOf(element)
        })
      })

      const onAnchorClick = (event: MouseEvent) => {
        if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
        const link = (event.target as Element).closest<HTMLAnchorElement>('a[href]')
        if (!link) return
        const destination = new URL(link.href, window.location.href)
        if (destination.pathname !== window.location.pathname || !destination.hash) return
        const target = document.querySelector(destination.hash)
        if (!target) return
        event.preventDefault()
        gsap.to(window, {
          duration: 0.68,
          ease: 'power2.inOut',
          scrollTo: { y: target, offsetY: 72, autoKill: true },
          overwrite: 'auto',
        })
      }
      document.addEventListener('click', onAnchorClick)
      gsap.delayedCall(0.12, () => ScrollTrigger.refresh())

      return () => {
        document.removeEventListener('click', onAnchorClick)
        hoverHandlers.forEach((cleanup) => cleanup())
      }
    })

    return () => motionMedia.revert()
  }, { dependencies: [pathname, navigationType], revertOnUpdate: true })

  return null
}
