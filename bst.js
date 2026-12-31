export function prettyPrint (node, prefix = '', isLeft = true) {
    if (node === null || node === undefined) {
      return;
    }
  
    prettyPrint(node.migi, `${prefix}${isLeft ? '│   ' : '    '}`, false);
    console.log(`${prefix}${isLeft ? '└── ' : '┌── '}${node.data}`);
    prettyPrint(node.hidari, `${prefix}${isLeft ? '    ' : '│   '}`, true);
}
  
export function Node(data) {
    return {
        data: data,
        hidari: null,
        migi: null
    }
}

function buildTree(arr) {
    if (arr.length === 0) {
        return null
    }

    const sortedArray = arr.sort((a, b) => a - b)
    const middleValue = Math.floor(sortedArray.length / 2)
    const hidariGroup = sortedArray.slice(0, middleValue)
    const migiGroup = sortedArray.slice(middleValue + 1)
    const root = sortedArray[middleValue]

    const node = Node(root)
    node.hidari = buildTree(hidariGroup)
    node.migi = buildTree(migiGroup)

    return node
}

export function Tree(arr) {
    return {
        root: buildTree(arr),
        includes: function includes (num) {
            let currentNode = this.root
            let included = false

            if (num === currentNode.data) {
                included = true;
                return included
            }

            while (currentNode.data !== num && currentNode.data !== null) {
                if (currentNode.data > num) {
                    currentNode = currentNode.hidari
                }

                if (currentNode === null) return included
                
                if (currentNode.data < num) {
                    currentNode = currentNode.migi
                }

                if (currentNode === null) return included

            }

            if (currentNode.data === num) {
                included = true
            }

            return included
        },

        insert: function insert (num) {
            let currentNode = this.root
            if (this.includes(num)) return this.root

            while (currentNode) {
                if (num < currentNode.data) {
                    if (currentNode.hidari === null) {
                        currentNode.hidari = Node(num)
                        return
                    }
                    currentNode = currentNode.hidari
                }

                if (num > currentNode.data) {
                    if (currentNode.migi === null) {
                        currentNode.migi = Node(num)
                        return
                    }
                    currentNode = currentNode.migi
                }
            }
        },

        deleteItem: function deleteItem (num) {
            let currentNode = this.root
            let pointerToParentNode
            let directionStepped

            while (currentNode) {
                if (num < currentNode.data) {
                    directionStepped = "hidari"
                    pointerToParentNode = currentNode
                    currentNode = currentNode.hidari
                }
                
                if (num > currentNode.data) {
                    directionStepped = "migi"
                    pointerToParentNode = currentNode
                    
                    currentNode = currentNode.migi
                }

                if (currentNode.data === num) {
                    console.log("WHICH DIRECTION DID WE STEP IN?", directionStepped)

                    // leaf case where both child nodes are null
                    if (currentNode.migi === null && currentNode.hidari === null) {
                        pointerToParentNode[directionStepped] = null
                    }

                    // case where left child is null
                    if (currentNode.hidari === null) {
                        pointerToParentNode[directionStepped] = currentNode.migi
                    }

                    // case where right child is null
                    if (currentNode.migi === null) {
                        pointerToParentNode[directionStepped] = currentNode.hidari
                    }
                    
                    return
                }
            }
        }

    }
}