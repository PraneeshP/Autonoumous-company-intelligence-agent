import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import { CompanyProfile, GraphData, GraphNode, GraphLink } from '../types';

interface KnowledgeGraphProps {
  data: CompanyProfile;
}

const KnowledgeGraph: React.FC<KnowledgeGraphProps> = ({ data }) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!data || !svgRef.current || !containerRef.current) return;

    // Transform Profile to Graph Data
    const nodes: GraphNode[] = [];
    const links: GraphLink[] = [];

    // Central Node
    nodes.push({ id: data.name, group: 'company', val: 20 });

    // Industry Node
    const indId = data.industry.sub_industry;
    nodes.push({ id: indId, group: 'industry', val: 15 });
    links.push({ source: data.name, target: indId, value: 2 });

    // People
    data.keyPeople.forEach(p => {
      nodes.push({ id: p.name, group: 'person', val: 10 });
      links.push({ source: data.name, target: p.name, value: 1 });
    });

    // Tech
    data.techStack.forEach(t => {
      nodes.push({ id: t, group: 'tech', val: 8 });
      links.push({ source: data.name, target: t, value: 1 });
    });

    // Location
    data.locations.forEach(l => {
        nodes.push({ id: l, group: 'location', val: 8 });
        links.push({ source: data.name, target: l, value: 1 });
    });

    const graphData: GraphData = { nodes, links };

    // D3 Setup
    const width = containerRef.current.clientWidth;
    const height = 400;
    
    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove(); // Clear previous

    const simulation = d3.forceSimulation(nodes as d3.SimulationNodeDatum[])
        .force("link", d3.forceLink(links).id((d: any) => d.id).distance(100))
        .force("charge", d3.forceManyBody().strength(-300))
        .force("center", d3.forceCenter(width / 2, height / 2));

    const link = svg.append("g")
        .attr("stroke", "#94a3b8")
        .attr("stroke-opacity", 0.6)
        .selectAll("line")
        .data(links)
        .join("line")
        .attr("stroke-width", 1.5);

    const node = svg.append("g")
        .attr("stroke", "#fff")
        .attr("stroke-width", 1.5)
        .selectAll("circle")
        .data(nodes)
        .join("circle")
        .attr("r", (d) => d.val)
        .attr("fill", (d) => {
            switch(d.group) {
                case 'company': return '#3b82f6'; // Blue
                case 'person': return '#f43f5e'; // Rose
                case 'tech': return '#10b981'; // Emerald
                case 'location': return '#f59e0b'; // Amber
                case 'industry': return '#8b5cf6'; // Violet
                default: return '#64748b';
            }
        })
        .call(d3.drag<SVGCircleElement, any>()
            .on("start", dragstarted)
            .on("drag", dragged)
            .on("end", dragended));

    // Labels
    const labels = svg.append("g")
        .selectAll("text")
        .data(nodes)
        .join("text")
        .text(d => d.id)
        .attr("text-anchor", "middle")
        .attr("dy", d => -d.val - 5)
        .attr("font-size", "10px")
        .attr("fill", "#475569")
        .attr("font-weight", "500");

    simulation.on("tick", () => {
        link
            .attr("x1", (d: any) => d.source.x)
            .attr("y1", (d: any) => d.source.y)
            .attr("x2", (d: any) => d.target.x)
            .attr("y2", (d: any) => d.target.y);

        node
            .attr("cx", (d: any) => d.x)
            .attr("cy", (d: any) => d.y);
            
        labels
            .attr("x", (d: any) => d.x)
            .attr("y", (d: any) => d.y);
    });

    function dragstarted(event: any, d: any) {
      if (!event.active) simulation.alphaTarget(0.3).restart();
      d.fx = d.x;
      d.fy = d.y;
    }

    function dragged(event: any, d: any) {
      d.fx = event.x;
      d.fy = event.y;
    }

    function dragended(event: any, d: any) {
      if (!event.active) simulation.alphaTarget(0);
      d.fx = null;
      d.fy = null;
    }

  }, [data]);

  return (
    <div ref={containerRef} className="w-full h-[400px] overflow-hidden rounded-xl bg-white/50 border border-slate-200">
      <svg ref={svgRef} width="100%" height="100%" />
    </div>
  );
};

export default KnowledgeGraph;