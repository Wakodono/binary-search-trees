import { Node, Tree, prettyPrint } from './bst.js'

describe('node', () => {
    test('returns a node object', () => {
        expect(Node(5)).toEqual({
            data: 5,
            hidari: null,
            migi: null
        })
    })

    test('returns data and neighbours', () => {
        expect(Node(23)).toEqual({
            data: 23,
            hidari: null,
            migi: null
        })
    })
})

describe('tree', () => {
    let arr;

    beforeEach(() => {
        arr = [1, 7, 4]
    })
    
    test('root is the default return of a single item node', () => {
        expect(Tree(arr).root).toEqual({
            data: 4,
            hidari: {
                data: 1,
                hidari: null,
                migi: null
            },
            migi: {
                data: 7,
                hidari: null,
                migi: null
            }
        })
    })

    test('an empty array returns null', () => {
        expect(Tree([]).root).toBe(null)
    })

    test('each node should have a left value', () => {
        expect(Tree(arr).root.hidari).toEqual({
            data: 1,
            hidari: null,
            migi: null,
        })
    })

    test('each node should have a right value', () => {
        expect(Tree(arr).root.migi).toEqual({
            data: 7,
            hidari: null,
            migi: null
        })
    })

})

describe('includes', () => {
    let arr;

    beforeEach(() => {
        arr = [1, 7, 4]
    })

    test('number not found', () => {
        prettyPrint(Tree(arr).root)

        expect(Tree(arr).includes(9)).toBe(false)
    })

    test('value is found at root', () => {
        expect(Tree(arr).includes(4)).toBe(true)
    })

    test('a smaller value is found by walking to the left', () => {
        expect(Tree(arr).includes(1)).toBe(true)
    })

    test('a larger value is found by walking to the right', () => {
        expect(Tree(arr).includes(7)).toBe(true)
    })
})

/* Write an insert(value) function that accepts a value and inserts a new node with that value into the tree. Be sure to insert in a way that preserves the “binary search” property: for each node, every node to its left must have a lower value, and every node to its right must have a greater value. If the function is called with a value that already exists in the tree, the function should do nothing. */
describe('insert', () => {
    let arr;

    beforeEach(() => {
        arr = [1, 7, 4]
    })

    test('insert method exists', () => {
        expect(Tree(arr).insert).toBeDefined()
    })

    test('do nothing for duplicate values', () => {
        expect(Tree(arr).insert(4)).toEqual({
            data: 4,
            hidari: 1,
            migi: 7,
            hidari:  {
                data: 1,
                hidari: null,
                migi: null,
            },
            migi: {
                data: 7,
                hidari: null,
                migi: null,
            },
        })
    })

    test('new value is added to tree', () => {
        const tree = Tree(arr)
        tree.insert(6)
        prettyPrint(tree.root)

        expect(tree.includes(6)).toBe(true)
    })
})

describe('delete', () => {
    let arr;

    beforeEach(() => {
        arr = [1, 7, 4]
    })

    test('delete method exists', () => {
        expect(Tree(arr).deleteItem).toBeDefined()
    })

    test('removes a smaller target node', () => {
        const tree = Tree(arr)

        tree.deleteItem(1)

        expect(tree.includes(1)).toBe(false)
        expect(tree.includes(7)).toBe(true)
        expect(tree.includes(4)).toBe(true)
    })

    test('removes a bigger target node', () => {
        const tree = Tree(arr)

        tree.deleteItem(7)

        expect(tree.includes(4)).toBe(true)
        expect(tree.includes(7)).toBe(false)
    })

    test('smaller child node of deleted item should survive', () => {
        const tree = Tree(arr)
        
        tree.insert(6)
        tree.deleteItem(7)

        expect(tree.includes(6)).toBe(true)
        expect(tree.includes(7)).toBe(false)
    })

    test('larger child node of deleted item should survive', () => {
        const tree = Tree(arr)
        
        tree.insert(8)
        tree.deleteItem(7)

        expect(tree.includes(8)).toBe(true)
        expect(tree.includes(7)).toBe(false)
    })


})