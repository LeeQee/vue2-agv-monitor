import { RectNode, RectNodeModel } from "@logicflow/core";
class UserTaskModel extends RectNodeModel {
    // 自定义节点的样式属性
    getNodeStyle() {
        const style = super.getNodeStyle();
        const properties = this.properties;
        if (properties.status === "pass") {
        style.stroke = "green";
        } else if (properties.status === "reject") {
        style.stroke = "red";
        } else {
        style.stroke = "rgb(24, 125, 255)";
        }
        style.strokeDasharray = "3 3";
        return style;
    }
    // 自定义节点的形状属性
    initNodeData(data) {
        super.initNodeData(data);
        this.width = 200;
        this.height = 80;
        this.radius = 50;
    }
}
class UserTaskView extends RectNode {}
export default {
    type: "UserTask",
    view: UserTaskView,
    model: UserTaskModel,
  };