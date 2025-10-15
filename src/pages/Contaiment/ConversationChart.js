import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import { useSelector } from 'react-redux';
import useResizeObserver from 'use-resize-observer';
import useMergedRefs from '@restart/hooks/useMergedRefs';
import classNames from 'classnames';
import { clamp, translateX, translateY, translateXY, Color } from './utils';
import {getMOverC} from "../../redux/reducers/dataSlice";

// https://docs.google.com/document/d/1wgaGxAKYvLWPVFHhx9LjINRR9Br6gmAv8WWv5foid2U/edit
const formula = x => (1 / (1 + (x ** (-2))));

const xDomains = [0, 1];
const yDomains = [0, 1];

const margin = {
  top: 15, right: 15, bottom: 45, left: 60,
};

const CLIP_PATH_ID = 'conversation-chart-area';
const MAIN_LINE_ID = 'main-line';
const CURRENT_POINT_ID = 'current-point';


const ConversationChart = () => {
  const containerRef = useRef(null);

  const svgRef = useRef(null);
  const currentPointRef = useRef(null);

  const xScaleRef = useRef(null);
  const yScaleRef = useRef(null);

  const { ref, width: globalWidth = 300 } = useResizeObserver();
  const mergedRef = useMergedRefs(containerRef, ref);

  const mOverC = useSelector(getMOverC);

  const lastValue = useRef(mOverC);

  useEffect(() => {
    const container = containerRef.current;

    const width = clamp(container.clientWidth, 300, 600);
    const height = container.clientHeight;

    const realWidth = width - margin.left - margin.right;
    const realHeight = height - margin.top - margin.bottom;

    const boundary = {
      top: margin.top,
      bottom: height - margin.bottom,
      left: margin.left,
      right: width - margin.right,
    };

    const xScale = d3.scaleLinear()
      .domain(xDomains)
      .range([margin.left, width - margin.right]);
    xScaleRef.current = xScale;

    const yScale = d3.scaleLinear()
      .domain(yDomains)
      .range([height - margin.bottom, margin.top]);
    yScaleRef.current = yScale;

    const numberOfPoints = 500;

    // value
    const currentXValue = 0.6; // this value doesn't matter, will be reset to the current value down in the next useEffect
    const currentYValue = formula(currentXValue);

    // position
    const currentX = margin.left + ((currentXValue - xDomains[0]) / (xDomains[1] - xDomains[0])) * (width - margin.left - margin.right);
    const currentY = margin.top + ((currentYValue - yDomains[1]) / (yDomains[0] - yDomains[1])) * (height - margin.top - margin.bottom);

    const svg = d3.create('svg');
    svgRef.current = svg;

    svg
      .attr('viewBox', [0, 0, width, height])
      .attr('width', width)
      .attr('height', height);

    // -----------------------------------------------------------------

    const appendVerticalTitle = () => {
      const container = svg
        .append('g');

      container.attr('transform', translateXY(19, boundary.top + realHeight / 2 + 60)); // (120 / 2) - half width of this title

      const title = container.append('text');

      title
        .attr('transform', 'rotate(-90)')
        .attr('fill', 'currentColor')
        .text('CONTAINMENT %')
        .classed('u-text200 u-fontMedium u-textNeutral80', true);
    };

    const appendHorizontalTitle = () => {
      const container = svg
        .append('g');

      container.attr(
        'transform',
        translateXY(
          boundary.left + realWidth / 2 - 55, // (110 / 2) - half width of this title
          height - 5,
        ),
      );

      const title = container.append('text');

      title
        .attr('fill', 'currentColor')
        .text('CONVERSATIONS %')
        .classed('u-text200 u-fontMedium u-textNeutral80', true);
    };

    const appendClipPath = () => {
      svg.append('clipPath')
        .attr('id', CLIP_PATH_ID)
        .append('rect')
        .attr('x', boundary.left)
        .attr('y', boundary.top - 1)
        .attr('width', realWidth)
        .attr('height', realHeight + 2); // 2px penalty if the curves overlaps the x axis and the highest line
    };

    const appendXAxis = () => {
      const xAxis = svg.append('g');

      xAxis
        .classed('u-textGray', true);

      xAxis.attr('transform', translateY(height - margin.bottom))
        .call(
          d3.axisBottom(xScale)
            .tickFormat(d => Math.round(d * 100))
            .tickSizeOuter(0),
        )
        .call(g => g.select('.domain')
          .attr('stroke', Color.MainLine),
        )
        .call(g => g.selectAll('.tick > line').remove())
        .call(g => g.attr('font-size', '12'))
        .call(g => g.selectAll('.tick > text')
          .attr('y', 12)
          .attr('fill', 'currentColor'),
        );
    };

    const appendYAxis = () => {
      const yAxis = svg.append('g');

      yAxis
        .classed('u-textGray', true);

      yAxis
        .attr('transform', translateX(boundary.left))
        .call(
          d3
            .axisLeft(yScale)
            .ticks(height / 50)
            .tickFormat(v => (Math.round(v * 100)))
            .tickSizeOuter(0),
        )
        .call(g => g.select('.domain')
          .attr('stroke', Color.MainLine),
        )
        .call(g => g.selectAll('.tick > line')
          .attr('stroke', Color.NormalLine)
          .attr('stroke-opacity', 0.8)
          .attr('x1', 0)
          .attr('x2', realWidth),
        )
        .call(g => g.attr('font-size', '12'))
        .call(g => g.selectAll('.tick > text')
          .attr('x', -15)
          .style('color', 'currentColor'),
        );
    };

    // The main line
    const appendLine = () => {
      const dataset = [];
      for (let i = 1; i <= numberOfPoints; i++) {
        const xTemp = xDomains[1] / numberOfPoints * i;
        const yTemp = formula(xTemp);

        dataset.push([xTemp, yTemp]);
      }

      const dLine = d3.line()
        .x(d => xScale(d[0]))
        .y(d => yScale(d[1]))
        .curve(d3.curveNatural); // Note this!

      const line = svg.append('path');
      line
        .datum(dataset)
        .attr('clip-path', `url(#${CLIP_PATH_ID})`)
        .attr('fill', 'none')
        .attr('stroke', Color.Highlighted)
        .attr('stroke-width', 2)
        .attr('d', dLine)
        // .attr('hidden', true)
        .attr('id', MAIN_LINE_ID);
    };

    const appendCurrentPoint = () => {
      const point = svg.append('circle');

      currentPointRef.current = point;

      point
        .attr('cx', currentX)
        .attr('cy', currentY)
        .attr('r', 6)
        .attr('fill', Color.Highlighted)
        .attr('stroke', '#ffffff')
        .attr('stroke-width', '3')
        .attr('id', CURRENT_POINT_ID);
    };

    // -----------------------------------------------------------------

    appendVerticalTitle();
    appendHorizontalTitle();

    appendClipPath();

    appendXAxis();
    appendYAxis();

    appendLine();
    appendCurrentPoint();

    container.appendChild(svg.node());

    return () => {
      container.removeChild(svg.node());
    };
  }, [globalWidth]);

  useEffect(() => {
    if (!currentPointRef.current || !svgRef.current) {
      return;
    }

    const updateCurrentPointPosition = () => {
      // This function is called at the very beginning, when the current point is initialized
      // So there's no old value and no new value. It just exists
      const container = containerRef.current;

      const width = clamp(container.clientWidth, 300, 600);
      const height = container.clientHeight;

      // value
      const currentXValue = mOverC;
      const currentYValue = formula(currentXValue);

      // position
      const nextX = margin.left + ((currentXValue - xDomains[0]) / (xDomains[1] - xDomains[0])) * (width - margin.left - margin.right);
      const nextY = margin.top + ((currentYValue - yDomains[1]) / (yDomains[0] - yDomains[1])) * (height - margin.top - margin.bottom);

      currentPointRef.current
        .attr('cx', nextX)
        .attr('cy', nextY)
        .attr('transform', undefined); // this attr is from gsap, need to remove this attr when width changes
    };

    updateCurrentPointPosition();
  }, [globalWidth, mOverC]);

  useEffect(() => {
    lastValue.current = mOverC;
  }, [mOverC]);

  return (
    <div
      className={classNames(
        'u-flexGrow1 u-flexShrink1 u-overflowHidden u-widthFull u-heightFull',
        'u-flex u-justifyContentCenter',
      )}
      style={{
        flexBasis: '100%',
      }}
      ref={mergedRef}
    />
  );
};

export default ConversationChart;
