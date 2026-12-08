import React from 'react'
import './TopPromoBar.css'

const PROMO_ITEMS = [
  {
    id: 'yahoo',
    badge: 'Y!',
    badgeBg: '#6001d2',
    text: 'Limited-Time Yahoo Publishing Offer',
  },
  {
    id: 'usatoday',
    badge: 'USA',
    badgeBg: '#009bff',
    text: 'Exclusive USA Today Publishing Deal — Claim Your Offer!',
  },
  {
    id: 'openpr',
    badge: 'PR',
    badgeBg: '#ff5a00',
    text: 'OpenPR Press Release Distribution — Reach a Global Audience',
  },
  {
    id: 'guestpost',
    badge: 'SEO', 
    badgeBg: '#ff4500',
    text: 'High-DR Guest Posting & Authority Backlinks — Pay Only When Satisfied',
  },
]

export default function TopPromoBar({ onNavigate }) {
  const handleContactClick = (event) => {
    event.preventDefault()
    if (onNavigate) {
      onNavigate('contact')
    }
  }

  const renderGroup = (groupKey) =>
    React.createElement(
      'div',
      { className: 'top-promo-bar__group', key: groupKey },
      PROMO_ITEMS.map((item) =>
        React.createElement(
          'div',
          { className: 'top-promo-bar__item', key: `${groupKey}-${item.id}` },
          React.createElement(
            'span',
            {
              className: 'top-promo-bar__badge',
              style: { backgroundColor: item.badgeBg },
              'aria-hidden': 'true',
            },
            item.badge
          ),
          React.createElement('span', { className: 'top-promo-bar__text' }, item.text),
          React.createElement(
            'button',
            {
              type: 'button',
              className: 'top-promo-bar__btn',
              onClick: handleContactClick,
            },
            'Contact'
          ),
          React.createElement(
            'span',
            { className: 'top-promo-bar__dot', 'aria-hidden': 'true' },
            '•'
          )
        )
      )
    )

  return React.createElement(
    'div',
    { className: 'top-promo-bar', role: 'region', 'aria-label': 'Promotional Offers' },
    React.createElement(
      'div',
      { className: 'top-promo-bar__track' },
      renderGroup('a'),
      renderGroup('b')
    )
  )
}
