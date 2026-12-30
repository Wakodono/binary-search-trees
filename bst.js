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

            while (currentNode) {
                if (num < currentNode.data) {
                    pointerToParentNode = currentNode
                    console.log("THIS IS THE FIRST IF WHERE THE PARENT NODE POINTER SHOULD BE 4", pointerToParentNode)
                    currentNode = currentNode.hidari
                }

                if (num > currentNode.data) {
                    pointerToParentNode = currentNode.migi

                    currentNode = currentNode.migi
                }

                if (currentNode.data === num) {
                    pointerToParentNode.hidari = null
                    console.log("THE SLOT THAT HOLDS 1 SHOULD BE NULL", pointerToParentNode.hidari)
                    console.log("THE NEW PARENT NODE", pointerToParentNode)
                    return
                }
            }
        }

    }
}