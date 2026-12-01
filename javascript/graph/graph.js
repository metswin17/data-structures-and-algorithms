'use strict';

class Vertex {
  constructor(value) {
    this.value = value;
  }
}

class Graph {
  constructor() {
    this.adjacencyList = new Map();
  }

  // Add a vertex to the graph.
  addVertex(value) {
    const vertex = new Vertex(value);
    this.adjacencyList.set(vertex, []);
    return vertex;
  }

  // Connect two vertices with an optional weight.
  addEdge(vertexA, vertexB, weight = 1) {
    if (!this.adjacencyList.has(vertexA) ||
        !this.adjacencyList.has(vertexB)) {
      throw new Error('Both vertices must already be in the graph.');
    }

    if (typeof weight !== 'number' ||
        !Number.isFinite(weight) || weight < 0) {
      throw new Error('Weight must be a non-negative number.');
    }

    this.adjacencyList.get(vertexA).push({
      vertex: vertexB,
      weight,
    });

    this.adjacencyList.get(vertexB).push({
      vertex: vertexA,
      weight,
    });
  }

  // Return all vertices.
  getVertices() {
    return [...this.adjacencyList.keys()];
  }

  // Return neighbors and their weights.
  getNeighbors(vertex) {
    if (!this.adjacencyList.has(vertex)) {
      throw new Error('Cannot find neighbors: vertex is not in this graph.');
    }

    return [...this.adjacencyList.get(vertex)];
  }

  // Return the total number of vertices.
  size() {
    return this.adjacencyList.size;
  }
}

module.exports = { Graph, Vertex };