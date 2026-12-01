'use strict';

const { Graph, Vertex } = require('../graph');

describe('Graph', () => {
  let graph;

  beforeEach(() => {
    graph = new Graph();
  });

  test('Successfully adds a vertex', () => {
    const A = graph.addVertex('A');
    expect(A.value).toBe('A');
    expect(A).toBeInstanceOf(Vertex);
  });

  test('Successfully adds an edge', () => {
    const A = graph.addVertex('A');
    const B = graph.addVertex('B');

    graph.addEdge(A, B);

    expect(graph.getNeighbors(A)[0].vertex).toBe(B);
    expect(graph.getNeighbors(B)[0].vertex).toBe(A);
  });

  test('Retrieves all vertices', () => {
    const A = graph.addVertex('A');
    const B = graph.addVertex('B');

    expect(graph.getVertices()).toEqual([A, B]);
  });

  test('Retrieves all appropriate neighbors', () => {
    const A = graph.addVertex('A');
    const B = graph.addVertex('B');
    const C = graph.addVertex('C');

    graph.addEdge(A, B);
    graph.addEdge(A, C);

    expect(graph.getNeighbors(A)).toEqual([
      { vertex: B, weight: 1 },
      { vertex: C, weight: 1 },
    ]);
  });

  test('Returns neighbors with weights', () => {
    const A = graph.addVertex('A');
    const B = graph.addVertex('B');

    graph.addEdge(A, B, 5);

    expect(graph.getNeighbors(A)).toEqual([
      { vertex: B, weight: 5 },
    ]);
  });

  test('Returns the correct graph size', () => {
    graph.addVertex('A');
    graph.addVertex('B');
    graph.addVertex('C');

    expect(graph.size()).toBe(3);
  });

  test('Handles one vertex with a self-loop', () => {
    const A = graph.addVertex('A');

    graph.addEdge(A, A, 5);

    expect(graph.size()).toBe(1);
    expect(graph.getVertices()).toEqual([A]);
    expect(graph.getNeighbors(A)).toEqual([
      { vertex: A, weight: 5 },
      { vertex: A, weight: 5 },
    ]);
  });

  test('Handles an empty graph', () => {
    expect(graph.getVertices()).toEqual([]);
    expect(graph.size()).toBe(0);
  });

  test('Returns an empty array for an isolated vertex', () => {
    const A = graph.addVertex('A');

    expect(graph.getNeighbors(A)).toEqual([]);
  });

  test('Uses a default weight of 1', () => {
    const A = graph.addVertex('A');
    const B = graph.addVertex('B');

    graph.addEdge(A, B);

    expect(graph.getNeighbors(A)[0].weight).toBe(1);
  });

  test('Throws an error for a missing vertex', () => {
    const A = graph.addVertex('A');
    const missing = new Vertex('Missing');

    expect(() => graph.addEdge(A, missing)).toThrow(
      'Both vertices must already be in the graph.'
    );

    expect(() => graph.getNeighbors(missing)).toThrow(
      'Cannot find neighbors: vertex is not in this graph.'
    );
  });

  test('Throws an error for an invalid weight', () => {
    const A = graph.addVertex('A');
    const B = graph.addVertex('B');

    expect(() => graph.addEdge(A, B, -5)).toThrow(
      'Weight must be a non-negative number.'
    );
  });
});