import { HtmlNode, HtmlNodeModel, h } from '@logicflow/core'
class ButtonNode extends HtmlNode {
  getAnchorShape(anchorData) {
    const { x, y, type } = anchorData
    if (type === 'right') {
      return h('rect', {
        type: 'right',
        x: x - 6,
        y: y - 5,
        width: 10,
        height: 10,
        className: 'right-anchor',
      })
    }
  }
  setHtml(rootEl) {
    const el = document.createElement('div')
    el.className = 'start-point-box flex-center'
    const html = `
      <div class="start-point flex-center">
        开始
      </div>`
    el.innerHTML = html
    rootEl.innerHTML = ''
    rootEl.appendChild(el)
  }
}

class ButtonNodeModel extends HtmlNodeModel {
  setAttributes() {
    this.width = 68
    this.height = 68
    this.text.editable = false
    this.menu = [{
      text: '属性',
      callback: node => this.graphModel.eventCenter.emit('custom:event', { name: 'start', node })
    }]
    if (this.properties.customData) {
      const custom = this.properties.customData
      if (custom.$run === true) this.menu = []
    }
  }
  initNodeData(data) {
    super.initNodeData(data)
    const rule = {
      validate: (sourceNode, targetNode, sourceAnchor, targetAnchor) => {
        if (sourceNode.id === targetNode.id) return false
        if (sourceAnchor.type === 'left') return false
        if (targetAnchor.type === 'right') return false
        const edge = targetNode.graphModel.edges
        const arr = edge.map(e => {
          return `${ e.sourceAnchorId }_${ e.targetAnchorId }`
        })
        const id = `${ sourceAnchor.id }_${ targetAnchor.id }`
        if (arr.includes(id)) return false
        return true
      },
    }
    this.sourceRules.push(rule)
  }
  getAnchorLineStyle() {
    const style = super.getAnchorLineStyle()
    style.stroke = '#323232'
    style.strokeWidth = '2'
    return style
  }
  getDefaultAnchor() {
    const { width, x, y, id } = this
    return [{
      x: x + width / 2,
      y,
      type: 'right',
      id: `${ id }_right`,
    }]
  }
  getOutlineStyle() {
    const style = super.getOutlineStyle()
    style.stroke = 'red'
    style.hover.stroke = 'red'
    return style
  }
  getAnchorStyle() {
    const style = super.getAnchorStyle()
    style.stroke = '#323232'
    style.r = 4
    style.hover.r = 8
    return style
  }
}

export default {
  type: 'start-point',
  view: ButtonNode,
  model: ButtonNodeModel
}