# Code Challenge 35: Graph Implementation

## Problem Domain

Implement an undirected, weighted graph using an adjacency
list. The graph must allow vertices to be added, connected,
retrieved, and counted. It must also return neighboring
vertices and their associated weights.

## Test Cases

| Operation | Expected Result |
|---|---|
| addVertex('A') | Vertex A |
| addEdge(A, B, 5) | A and B connected |
| getVertices() | All vertices |
| getNeighbors(A) | Neighbors with weights |
| size() | Total number of vertices |
| Empty graph | Size 0 and empty vertex array |
| Single vertex with self-loop | One vertex connected to itself |

## Visualization

```text
          A
         / \
       5/   \2
       /     \
      B       C

Adjacency List:

A -> B (5), C (2)
B -> A (5)
C -> A (2)

Vertices: 3
Edges: 2
```

## Algorithm

### 1. addVertex

Create a vertex, initialize an empty neighbor list,
and return the vertex.

### 2. addEdge

Verify both vertices exist and the weight is valid.
Connect both vertices with the assigned weight.

### 3. getVertices

Retrieve all vertices from the adjacency list
and return them as an array.

### 4. getNeighbors

Verify the vertex exists and return its neighboring
edges and weights.

### 5. size

Return the total number of vertices in the adjacency list.

## Pseudocode

### 1. addVertex

```text
FUNCTION addVertex(value)
    CREATE vertex with value
    STORE vertex with empty neighbor list
    RETURN vertex
END FUNCTION
```

### 2. addEdge

```text
FUNCTION addEdge(A, B, weight = 1)
    IF either vertex is missing
        THROW error
    IF weight is invalid
        THROW error
    ADD B and weight to A's neighbors
    ADD A and weight to B's neighbors
END FUNCTION
```

### 3. getVertices

```text
FUNCTION getVertices()
    GET all adjacency list keys
    RETURN keys as an array
END FUNCTION
```

### 4. getNeighbors

```text
FUNCTION getNeighbors(vertex)
    IF vertex does not exist
        THROW error
    RETURN copy of neighbor list
END FUNCTION
```

### 5. size

```text
FUNCTION size()
    RETURN adjacency list size
END FUNCTION
```

## Verify

1. Create an empty graph.
2. Add vertices A, B, and C.
3. Connect A to B with weight 5.
4. Connect A to C with weight 2.
5. Retrieve all vertices: A, B, C.
6. Retrieve A's neighbors: B (5), C (2).
7. Verify both connections are bidirectional.
8. Verify graph size returns 3.

## Big O

| Method | Time | Space |
|---|---|---|
| addVertex | O(1) | O(1) |
| addEdge | O(1) | O(1) |
| getVertices | O(V) | O(V) |
| getNeighbors | O(d) | O(d) |
| size | O(1) | O(1) |

V represents the number of vertices.
d represents the number of neighbor entries for a vertex.

Overall graph storage: O(V + E).

Map operations are assumed to be constant time,
and array insertion is amortized constant time.

## Testing

Run from the javascript directory:

```bash
npx jest graph/__tests__/graph.test.js --runInBand
```

Results:

- Test Suites: 1 passed, 1 total
- Tests: 12 passed, 12 total

## Implementation Notes

- Uses a Map to represent the adjacency list.
- Edges are undirected and weighted.
- Default edge weight is 1.
- Invalid vertices and weights produce descriptive errors.
- Isolated vertices return an empty neighbor array.
- Self-loops create two adjacency entries.

## Acknowledgments

Implementation based on Jason Timm's Class 35
JavaScript Graph classroom demonstration.