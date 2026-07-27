import React from 'react'
import { statusColor, humanize } from '../../utils/formatters'

export default function Badge({ status }) {
  return <span className={`badge ${statusColor(status)}`}>{humanize(status)}</span>
}
