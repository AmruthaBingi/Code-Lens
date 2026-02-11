
import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import { FlowNode, FlowEdge } from '../types';

interface FlowGraphProps {
  nodes: FlowNode[];
  edges: FlowEdge[];
}

const FlowGraph: React.FC<FlowGraphProps> = ({ nodes, edges }) => {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current || !nodes.length) return;

    const width = svgRef.current.clientWidth || 600;
    const height = 400;

    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    const g = svg.append("g");

    // Simulation setup
    const simulation = d3.forceSimulation<any>(nodes as any)
      .force("link", d3.forceLink(edges).id((d: any) => d.id).distance(100))
      .force("charge", d3.forceManyBody().strength(-300))
      .force("center", d3.forceCenter(width / 2, height / 2))
      .force("collision", d3.forceCollide().radius(60));

    // Arrowhead definition
    svg.append("defs").append("marker")
      .attr("id", "arrowhead")
      .attr("viewBox", "-0 -5 10 10")
      .attr("refX", 25)
      .attr("refY", 0)
      .attr("orient", "auto")
      .attr("markerWidth", 6)
      .attr("markerHeight", 6)
      .attr("xoverflow", "visible")
      .append("svg:path")
      .attr("d", "M 0,-5 L 10 ,0 L 0,5")
      .attr("fill", "#94a3b8")
      .style("stroke", "none");

    const link = g.append("g")
      .attr("stroke", "#475569")
      .attr("stroke-opacity", 0.6)
      .selectAll("line")
      .data(edges)
      .join("line")
      .attr("stroke-width", 2)
      .attr("marker-end", "url(#arrowhead)");

    const node = g.append("g")
      .selectAll("g")
      .data(nodes)
      .join("g")
      .call(d3.drag<any, any>()
        .on("start", (event, d) => {
          if (!event.active) simulation.alphaTarget(0.3).restart();
          d.fx = d.x;
          d.fy = d.y;
        })
        .on("drag", (event, d) => {
          d.fx = event.x;
          d.fy = event.y;
        })
        .on("end", (event, d) => {
          if (!event.active) simulation.alphaTarget(0);
          d.fx = null;
          d.fy = null;
        })
      );

    node.append("rect")
      .attr("width", 120)
      .attr("height", 40)
      .attr("x", -60)
      .attr("y", -20)
      .attr("rx", 6)
      .attr("fill", (d: any) => {
        switch (d.type) {
          case 'start': return '#10b981';
          case 'decision': return '#f59e0b';
          case 'end': return '#ef4444';
          default: return '#3b82f6';
        }
      })
      .attr("stroke", "#1e293b")
      .attr("stroke-width", 1.5);

    node.append("text")
      .text((d: any) => d.label)
      .attr("text-anchor", "middle")
      .attr("dy", ".35em")
      .attr("fill", "white")
      .attr("font-size", "10px")
      .attr("font-weight", "600")
      .style("pointer-events", "none")
      .each(function(d) {
         const self = d3.select(this);
         const words = (d as any).label.split(/\s+/);
         if (words.length > 2) {
            self.text("");
            self.append("tspan").text(words.slice(0, 2).join(" ")).attr("x", 0).attr("dy", "-0.2em");
            self.append("tspan").text(words.slice(2).join(" ")).attr("x", 0).attr("dy", "1.2em");
         }
      });

    simulation.on("tick", () => {
      link
        .attr("x1", (d: any) => d.source.x)
        .attr("y1", (d: any) => d.source.y)
        .attr("x2", (d: any) => d.target.x)
        .attr("y2", (d: any) => d.target.y);

      node.attr("transform", (d: any) => `translate(${d.x},${d.y})`);
    });

    const zoom = d3.zoom<SVGSVGElement, unknown>()
      .scaleExtent([0.5, 3])
      .on("zoom", (event) => {
        g.attr("transform", event.transform);
      });

    svg.call(zoom);

    return () => simulation.stop();
  }, [nodes, edges]);

  return (
    <div className="w-full h-full bg-slate-900/50 rounded-xl overflow-hidden border border-slate-700 relative">
      <div className="absolute top-4 left-4 z-10 bg-slate-800/80 px-3 py-1 rounded text-xs text-slate-400 border border-slate-700">
        Execution Flow Map
      </div>
      <svg ref={svgRef} className="w-full h-[400px] cursor-move" />
    </div>
  );
};

export default FlowGraph;
