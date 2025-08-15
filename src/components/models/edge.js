import { BezierEdge, BezierEdgeModel } from '@logicflow/core'
import { v4 as setUuid } from 'uuid'
class SequenceModel extends BezierEdgeModel {
  createId() {
    return (setUuid(true)).replace(/-/g, '')
  }
  setAttributes() {
    this.offset = 150
    this.draggable = false
    this.text.editable = false
    this.menu = [{
      text: '删除',
      callback: edge => {
        this.graphModel.eventCenter.emit('custom:event', { name: 'edge', node: edge })
      }
    }]
    if (this.properties.customData) {
      const custom = this.properties.customData
      if (custom.$run === true) this.menu = []
    }
  }
  getEdgeStyle() {
    const style = super.getEdgeStyle()
    style.stroke = '#000000'
    style.strokeWidth = 2
    return style
  }
}
export default {
  type: 'sequence',
  view: BezierEdge,
  model: SequenceModel,
}