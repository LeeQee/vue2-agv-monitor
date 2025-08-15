import { HtmlNode, HtmlNodeModel, h } from '@logicflow/core'

const setStatus = function(props, $status) {
  let [el, rl, className, icon, barClass] = [null, null, null, null, null]
  if ($status) {
    if ($status === 'DEBUG') {
      className = 'status-debug'
      icon = 'ri-bug-line'
      barClass = 'bottom-bar-debug bottom-bar-debug-animat'
      rl = document.createElement('div')
      rl.className = 'node-model-release'
      rl.style="width: auto;"
      rl.onclick = function() {
        props.graphModel.eventCenter.emit('custom:event', {
          name: 'release',
          node: { id: props.model.id }
        })
      }
      rl.innerHTML = `<i class="ri-play-fill"></i><div>放行</div>`
    } else if ($status === 'SUCCESS') {
      className = 'status-success'
      icon = 'ri-check-line'
      barClass = 'bottom-bar-success'
    } else if ($status === 'RUNNING') {
      className = 'status-running'
      icon = 'ri-arrow-right-line'
      barClass = 'bottom-bar-running'
    } else if ($status === 'ERROR') {
      className = 'status-error'
      icon = 'ri-close-line'
      barClass = 'bottom-bar-error'
    }
    let [elContext, deBugIocn] = [null, null]
    if ($status === 'DEBUG') {
      elContext = document.createElement('div')
      elContext.className = 'status-debug-bg'
      deBugIocn = document.createElement('div')
      deBugIocn.className = 'status-debug-icon flex-center'
      deBugIocn.innerHTML = `<i class="${icon}"></i>`
    } else {
      elContext = document.createElement('i')
      elContext.className = icon
    }
    el = document.createElement('div')
    el.className = `node-model-status flex-center ${className}`
    el.appendChild(elContext)
    if (deBugIocn !== null) {
      el.style = 'top: -2px !important; right: -2px !important;'
      el.appendChild(deBugIocn)
    }
  }
  return { el: el, rl: rl, barClass: barClass }
}

class ButtonNode extends HtmlNode {
  getAnchorShape(anchorData) {
    if (anchorData.type === 'left') {
      return h('rect', {
        type: 'left',
        x: anchorData.x - 4,
        y: anchorData.y - 5,
        width: 10,
        height: 10,
        className: 'left-anchor'
      })
    }
    if (anchorData.type === 'right') {
      return h('rect', {
        type: 'right',
        x: anchorData.x - 6,
        y: anchorData.y - 5,
        width: 10,
        height: 10,
        className: 'right-anchor'
      })
    }
  }
  setHtml(rootEl) {
    const el = document.createElement('div')
    el.className = 'node-model-box'
    const contain = document.createElement('div')
    contain.className = 'node-model-contain'

    const node = document.createElement('div')
    node.className = 'node-model'
    const { color, bgColor, icon } = this.props.model.properties

    // 获取状态
    const $status = this.props.model.properties.$status
    const status = setStatus(this.props, $status)
    if (status.el !== null) contain.appendChild(status.el)
    let statusClassName = 'bottom-bar'
    if (status.barClass !== null) statusClassName = `bottom-bar ${status.barClass}`
    node.innerHTML = `
    <div
      class="node-model-left flex-center"
      style="color: ${color}; background-color: ${bgColor}"
    >
      <i class="${icon}" style="color: ${color}"></i>
    </div>
    <div class="node-model-right">
      <div style="width: 100%;" class="text-hide">
        ${this.props.model.properties.$_modelName ? this.props.model.properties.$_modelName : this.props.model.properties.name}
      </div>
      <div class="${statusClassName}"></div>
    </div>`
    contain.appendChild(node)

    // debug标记
    const $isDebug = this.props.model.properties.$isDebug
    if ($isDebug === true) {
      const isBreak = document.createElement('div')
      isBreak.className = 'node-is-break flex-center'
      isBreak.style = 'top: -5px; left: -5px;'
      isBreak.innerHTML = '<i class="ri-bug-fill"></i>'
      contain.appendChild(isBreak)
    }

    const isRunning = this.props.model.properties.$isRunning
    if (isRunning === true) {
      const tool = document.createElement('div')
      tool.className = 'node-model-tool'
      tool.style = 'display: flex; align-items: center;'

      if ($isDebug === true) {
        // 查看上下文
        const context = document.createElement('div')
        context.className = 'node-is-context'
        context.style="width: auto; margin-right: 8px;"
        const [c_i, c_div] = [document.createElement('i'), document.createElement('div')]
        c_i.className = 'ri-file-search-fill'
        c_div.innerText = '查看上下文'
        c_div.onclick = () => {
          this.props.graphModel.eventCenter.emit('custom:event', {
            name: 'getContext',
            node: this.props.model
          })
        }
        context.appendChild(c_i)
        context.appendChild(c_div)
        tool.appendChild(context)
      }

      if (status.rl !== null) tool.appendChild(status.rl)
      contain.appendChild(tool)
    }

    el.appendChild(contain)
    rootEl.innerHTML = ''
    rootEl.appendChild(el)
  }

  shouldUpdate() {
    if (this.preProperties && this.preProperties === this.currentProperties) return
    this.preProperties = this.currentProperties
    return true
  }
  componentDidMount() {
    if (this.shouldUpdate()) {
      this.setHtml(this.rootEl)
    }
  }
  componentDidUpdate() {
    if (this.shouldUpdate()) {
      this.setHtml(this.rootEl)
    }
  }
}

class ButtonNodeModel extends HtmlNodeModel {
  setAttributes() {
    this.width = 192
    this.height = 40
    this.text.editable = false
    const debug = {
      text: '断点',
      callback: node => {
        this.graphModel.eventCenter.emit('custom:event', { name: 'debug', node })
      }
    }
    const removeDebug = {
      text: '取消断点',
      callback: node => {
        this.graphModel.eventCenter.emit('custom:event', { name: 'removeDebug', node })
      }
    }
    const context = {
      text: '查看上下文',
      callback: node => {
        this.graphModel.eventCenter.emit('custom:event', { name: 'getContext', node })
      }
    }
    const release = {
      text: '放行',
      callback: node => {
        this.graphModel.eventCenter.emit('custom:event', { name: 'release', node })
      }
    }
    const info = {
      text: '属性',
      callback: node => {
        this.graphModel.eventCenter.emit('custom:event', { name: 'info', node })
      }
    }
    this.menu = [
      {
        text: '复制',
        callback: node => {
          this.graphModel.eventCenter.emit('custom:event', { name: 'clone', node })
        }
      },
      {
        text: '删除',
        callback: node => {
          this.graphModel.eventCenter.emit('custom:event', { name: 'modelDelete', node })
        }
      },
      {
        text: '属性',
        callback: node => {
          this.graphModel.eventCenter.emit('custom:event', { name: 'info', node })
        }
      }
    ]
    if (this.properties?.$isDebug === true) {
      this.menu.unshift(removeDebug)
    } else {
      this.menu.unshift(debug)
    }
    if (this.properties?.$isRunning === true) {
      this.menu = [debug]
      if (this.properties?.$isDebug === true) {
        this.menu = [removeDebug, context]
        if (this.properties.$status === 'DEBUG') {
          this.menu.push(release)
        }
      }
      this.menu.push(info)
    }
  }
  initNodeData(data) {
    super.initNodeData(data)
    const rule = {
      validate: (sourceNode, targetNode, sourceAnchor, targetAnchor) => {
        if (sourceNode.properties.$isRunning === true) return false
        if (targetNode.properties.$isRunning === true) return false
        if (sourceNode.id === targetNode.id) return false
        if (sourceAnchor.type === 'left') return false
        if (targetAnchor.type === 'right') return false
        const edge = targetNode.graphModel.edges
        const arr = edge.map(e => {
          return `${e.sourceAnchorId}_${e.targetAnchorId}`
        })
        const id = `${sourceAnchor.id}_${targetAnchor.id}`
        if (arr.includes(id)) return false
        return true
      }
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
    return [{
      x: this.x - this.width / 2,
      y: this.y,
      type: 'left',
      id: `${this.id}_left`,
      fill: 'red'
    }, {
      x: this.x + this.width / 2,
      y: this.y,
      type: 'right',
      id: `${this.id}_right`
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
  type: 'model-node',
  view: ButtonNode,
  model: ButtonNodeModel
}