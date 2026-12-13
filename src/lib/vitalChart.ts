import { init, use } from 'echarts/core'
import { LineChart } from 'echarts/charts'
import { GridComponent } from 'echarts/components'
import { SVGRenderer } from 'echarts/renderers'
import { fieldData, type vitals } from '../config/profile'

use([LineChart, GridComponent, SVGRenderer])

// Render just the marks at build time. HTML handles responsive labels and accessible values.
export function renderLine({ name, max }: (typeof vitals)[number]) {
  const chart = init(null, null, { renderer: 'svg', ssr: true, width: 640, height: 220 })
  try {
    chart.setOption({
      animation: false,
      grid: { top: 0, bottom: 0, left: 0, right: 0 },
      xAxis: { type: 'category', show: false, boundaryGap: false, data: ['Before', 'After'] },
      yAxis: { type: 'value', min: 0, max, show: false },
      series: [
        {
          name,
          type: 'line',
          silent: true,
          showSymbol: false,
          lineStyle: { width: 3, color: 'var(--accent)' },
          data: [fieldData.before[name], fieldData.after[name]],
        },
      ],
    })
    return chart
      .renderToSVGString({ useViewBox: true })
      .replace('<svg ', '<svg preserveAspectRatio="none" ')
      .replace(/<style[\s\S]*?<\/style>/g, '')
  } finally {
    chart.dispose()
  }
}
