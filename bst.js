const prettyPrint = (node, prefix = '', isLeft = true) => {
    if (node === null || node === undefined) {
      return;
    }
  
    prettyPrint(node.right, `${prefix}${isLeft ? '│   ' : '    '}`, false);
    console.log(`${prefix}${isLeft ? '└── ' : '┌── '}${node.data}`);
    prettyPrint(node.left, `${prefix}${isLeft ? '    ' : '│   '}`, true);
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

            // check that the current node's data property is the target value ✅
            // IF the value is smaller we move current node to the left ✅
            // IF the value is larger we move the current node to the right ✅
            // IF we find the value we change included to true and return it
            // IF we find null we change included to false and return it

            // Keep doing that until while the current node's data value !== num AND !== null

            while (currentNode.data !== num && currentNode.data !== null) {
                console.log(currentNode)
                
                if (num > currentNode.data) {
                    currentNode = currentNode.migi
                }
                
                if (num < currentNode.data) {
                    currentNode = currentNode.hidari
                }

            }

            if (currentNode.data === num) {
                included = true
            }

            return included

        }
    }
}