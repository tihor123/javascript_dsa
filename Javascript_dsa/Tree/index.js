class TreeNode {
    constructor(node) {
        this.node = node;
        this.children = [];
    }

    addChild(childNode) {
        this.children.push(childNode)
    }
}

class Tree {
    constructor(root){
        this.root = new TreeNode(root);
    }
}

let a = new TreeNode(2)