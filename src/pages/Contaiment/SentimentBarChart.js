import React, {useEffect, useRef} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import * as d3 from 'd3';
import useResizeObserver from 'use-resize-observer';
import useMergedRefs from '@restart/hooks/useMergedRefs';
import classNames from 'classnames';

import {round2, clamp, translateX, translateY, translateXY, Color} from './utils';
import {formatter} from "../../utils/functions";
import {updateMaxSentimentThreshold, updateMinSentimentThreshold} from "../../redux/reducers/dataSlice";
import {selectData} from "../../redux/reducers/dataSlice";


const roundedRect = (x, y, width, height, r) => {
    // https://observablehq.com/@wattenberger/d3-bar-chart
    const arc = (r, sign) => (
        r ? `a${r * sign[0]}, ${r * sign[1]} 0 0 1 ${r * sign[2]}, ${r * sign[3]}`
            : ''
    );

    return (`
    M${x + r[0]},${y}
    h${width - r[0] - r[1]} ${arc(r[1], [1, 1, 1, 1])}
    v${height - r[1] - r[2]} ${arc(r[2], [1, 1, -1, 1])}
    h${-width + r[2] + r[3]} ${arc(r[3], [1, 1, -1, -1])}
    v${-height + r[3] + r[0]} ${arc(r[0], [1, 1, 1, -1])}
    z
  `);
};

const SentimentBarChart = () => {
    const dispatch = useDispatch();
    const {conversations, ...data} = useSelector(selectData)
    const scores = conversations.map(i => i["sentiment"])
    const minSentimentThreshold = data["selected_sentiment_lower_bound"];
    const maxSentimentThreshold = data["selected_sentiment_upper_bound"];
    const minThresholdRef = useRef(minSentimentThreshold);
    const maxThresholdRef = useRef(maxSentimentThreshold);

    const containerRef = useRef(null);
    const {ref, width: globalWidth = 700} = useResizeObserver();
    const mergedRef = useMergedRefs(containerRef, ref);

    useEffect(() => {
        // This effect is to update the ref with latest value
        // When the chart is re-rendered, it takes the latest value
        // Dont need to convert minThreshold to a state
        // We just want to get the latest value, not to bind 2 ways
        minThresholdRef.current = minSentimentThreshold;
    }, [minSentimentThreshold]);

    useEffect(() => {
        // This effect is to update the ref with latest value
        // When the chart is re-rendered, it takes the latest value
        // Dont need to convert maxThreshold to a state
        // We just want to get the latest value, not to bind 2 ways
        maxThresholdRef.current = maxSentimentThreshold;
    }, [maxSentimentThreshold]);

    useEffect(() => {
        const container = containerRef.current;
        if (!container) {
            return () => {
            };
        }

        const NUMBER_OF_BINS = 40;
        const HIGHLIGHTED_AREA_CLASS = 'highlighted-area';
        const VERTICAL_LINE_CLASS = 'vertical-line';
        const DEFAULT_TICKS = [-1, -0.8, -0.6, -0.4, -0.2, 0, 0.2, 0.4, 0.6, 0.8, 1];

        const margin = {
            top: 20, right: 30, bottom: 70, left: 100,
        };

        const columnGap = 4;

        const width = clamp(container.clientWidth, 500, 1000);
        const height = container.clientHeight;

        const realWidth = width - margin.left - margin.right;
        const realHeight = height - margin.top - margin.bottom;

        const boundary = {
            top: margin.top,
            bottom: height - margin.bottom,
            left: margin.left,
            right: width - margin.right,
        };

        const xDomain = [-1, 1];
        const xDomainLength = 2; // 1 - -1

        const getXRatioByValue = value => (value - xDomain[0]) / xDomainLength;
        const getXByValue = value => margin.left + getXRatioByValue(value) * realWidth;

        const getXRatioByX = x => (x - boundary.left) / realWidth;
        const getXValueByRatio = ratio => -1 + ratio * 2;

        // Initial values of 2 lines
        let [valueOfFirstLine, valueOfSecondLine] = [minThresholdRef.current, maxThresholdRef.current];

        const bins = d3.bin().domain([-1, 1]).thresholds(NUMBER_OF_BINS)(scores);

        const svg = d3.create('svg')
            .attr('viewBox', [0, 0, width, height])
            .attr('width', width)
            .attr('height', height);

        // -----------------------------------------------------------

        const appendVerticalTitle = () => {
            const container = svg
                .append('g');

            container.attr('transform', translateXY(27, boundary.top + realHeight / 2 + 60)); // (120 / 2) - half width of this title

            const title = container.append('text');

            title
                .attr('transform', 'rotate(-90)')
                .attr('fill', 'currentColor')
                .text('CONVERSATIONS')
                .classed('u-text200 u-fontMedium u-textNeutral80', true);
        };

        const appendHorizontalTitle = () => {
            const container = svg
                .append('g');

            container.attr(
                'transform',
                translateXY(
                    boundary.left + realWidth / 2 - 65, // (130 / 2) - half width of this title
                    height - 20,
                ),
            );

            const title = container.append('text');

            title
                .attr('fill', 'currentColor')
                .text('SENTIMENT SCORES')
                .classed('u-text200 u-fontMedium u-textNeutral80', true);
        };

        const appendXAxis = () => {
            const x = d3.scaleLinear()
                .domain(xDomain)
                .range([boundary.left, boundary.right]);

            const xAxis = svg.append('g');

            xAxis
                .classed('u-textGray', true);

            xAxis
                .attr('transform', translateY(boundary.bottom))
                .call(
                    d3.axisBottom(x)
                        .tickValues(DEFAULT_TICKS)
                        .tickFormat(round2)
                        .tickSizeOuter(0),
                )
                .call(g => g.select('.domain')
                    .attr('stroke', Color.MainLine)
                    .remove(), // to avoid 2 lines overlapping
                )
                .call(g => g.selectAll('.tick > line').remove())
                .call(g => g.attr('font-size', '12'))
                .call(g => g.selectAll('.tick > text')
                    .attr('y', 12)
                    .attr('fill', 'currentColor'),
                );

            const repaintXAxis = () => {
                xAxis
                    .selectAll('.tick > text')
                    .attr('hidden', (d) => {
                        // "Math.abs(0.2 * 10 - 0.3 * 10)" = 1;
                        // "Math.abs(0.2 - 0.3) * 10" = 0.999999996
                        const diff1 = Math.abs(d * 10 - valueOfFirstLine * 10);
                        const diff2 = Math.abs(d * 10 - valueOfSecondLine * 10);

                        return ((diff1 < 1 || diff2 < 1) ? 'true' : undefined);
                    });
            };

            return {x, repaintXAxis};
        };

        const appendYAxis = () => {
            const y = d3.scaleLinear()
                .range([boundary.bottom, boundary.top])
                .domain([0, Math.ceil(d3.max(bins, d => d.length) * 1.2)]).nice(); // * 1.2 to leave some space above the highest column

            const yAxis = svg.append('g');
            const padding = 10; // to leave some space between this axis and the first column

            yAxis
                .classed('u-textGray', true);

            yAxis
                .attr('transform', translateX(margin.left - padding))
                .call(
                    d3.axisLeft(y).ticks(height / 80).tickSizeOuter(0),
                )
                .call(g => g.select('.domain')
                    .attr('stroke', Color.MainLine),
                )
                .call(g => g.selectAll('.tick > line')
                    .attr('stroke', d => (d === 0 ? Color.MainLine : Color.NormalLine)) // fill the first line with main color to mimic x domain's line
                    .attr('stroke-opacity', 0.8)
                    .attr('x1', 0)
                    .attr('x2', realWidth - columnGap + padding),
                )
                .call(g => g.attr('font-size', '12'))
                .call(g => g.selectAll('.tick > text')
                    .attr('x', -15)
                    .attr('fill', 'currentColor'),
                );

            return {y, yAxis};
        };

        const appendVerticalLine = () => {
            const dashedLinePath = d3.line()([[0, 0], [0, realHeight]]);

            const verticalLine = svg.append('g');
            verticalLine.attr('transform', translateY(20));

            verticalLine
                .append('path')
                .attr('d', dashedLinePath)
                .attr('stroke', Color.Highlighted)
                .attr('stroke-opacity', 0.6)
                .style('stroke-dasharray', ('12, 12'))
                .style('stroke-width', 2)
                .classed(VERTICAL_LINE_CLASS, true);

            verticalLine
                .append('circle')
                .attr('cx', 0)
                .attr('cy', realHeight / 2)
                .attr('r', 8)
                .attr('fill', Color.Highlighted)
                .attr('stroke', '#ffffff')
                .attr('stroke-width', 4)
                .style('filter', 'drop-shadow(0px 0px 5px rgba(0, 0, 0, .4))')
                .classed('u-cursorEwResize', true);

            verticalLine
                .append('text')
                .attr('fill', Color.Highlighted)
                .attr('dx', '-0.71em')
                .attr('dy', boundary.bottom)
                .attr('font-size', 12)
                .text('0')
                .classed('line-value', true);

            return verticalLine;
        };

        const moveLineAlongX = (line, x) => {
            line.attr('transform', translateXY(x, boundary.top + 1)); // 1px for the domain line's height
        };

        const snapVerticalLine = (line, value) => {
            line.attr('transform', translateXY(getXByValue(value), boundary.top + 1)); // 1px for the domain line's height
        };

        const populateData = (x, y) => {
            const columnSelector = `path:not(.domain):not(.${VERTICAL_LINE_CLASS})`;
            const oneFifth = v => Math.round(v * 0.3);

            svg
                .selectAll(columnSelector)
                .data(bins)
                .enter()
                .append('path')
                .attr('d', (d) => {
                    if (d.length === 0) {
                        // Do not draw the column if no data attached
                        return undefined;
                    }

                    return roundedRect(
                        x(d.x0),
                        y(d.length),
                        x(d.x1) - x(d.x0) - columnGap,
                        height - y(d.length) - margin.bottom,
                        [
                            oneFifth(x(d.x1) - x(d.x0) - columnGap),
                            oneFifth(x(d.x1) - x(d.x0) - columnGap),
                            0,
                            0,
                        ],
                    );
                });

            const repaint = () => {
                /**
                 * Highlight columns based on values
                 * @param {fromValue} [-1, 1], from which value columns should be highlighted
                 * @param {untilValue} [-1, 1], until which value columns should be highlighted
                 * @returns undefined
                 */

                const fromValue = valueOfFirstLine;
                const untilValue = valueOfSecondLine;

                // This value is at the center of the column
                const getValueByIndex = index => (xDomain[0] + xDomainLength / NUMBER_OF_BINS * (index) + 0.025);

                svg.selectAll(columnSelector)
                    .attr('fill', (_, i) => (fromValue <= getValueByIndex(i) && getValueByIndex(i) <= untilValue ? '#375DE7' : '#EBECF0'));
            };

            return repaint;
        };

        const appendHighlightedArea = () => {
            const highlightedArea = svg.append('g');
            highlightedArea.append('rect').classed(`${HIGHLIGHTED_AREA_CLASS}`, true);

            const repaintHighlightedArea = () => {
                const x = getXByValue(valueOfFirstLine);
                const ownWidth = (Math.abs(valueOfFirstLine - valueOfSecondLine)) / xDomainLength * realWidth;

                highlightedArea
                    .select('rect')
                    .attr('transform', translateXY(x, boundary.top))
                    .attr('width', ownWidth)
                    .attr('height', realHeight)
                    .attr('fill', Color.HighlightedArea)
                    .attr('fill-opacity', 0.2);
            };

            repaintHighlightedArea();

            return repaintHighlightedArea;
        };

        // -----------------------------------------------------------

        appendVerticalTitle();
        appendHorizontalTitle();

        // X axis and Y axis
        const {x, repaintXAxis} = appendXAxis();
        const {y} = appendYAxis();

        // Highlighted area
        const repaintHighlightedArea = appendHighlightedArea();

        // Pour data into columns
        // Do this after appending the region so that it goes on top of the region
        const repaintColumns = populateData(x, y);

        const firstLine = appendVerticalLine();
        const secondLine = appendVerticalLine();

        const repaintVerticalLines = () => {
            firstLine.select('.line-value').text(formatter.escapeHTML(round2(valueOfFirstLine)));
            secondLine.select('.line-value').text(formatter.escapeHTML(round2(valueOfSecondLine)));

            repaintXAxis();
        };

        const repaint = () => {
            repaintColumns();
            repaintHighlightedArea();
            repaintVerticalLines();
        };


        const snapFirstLine = () => {
            valueOfFirstLine = Math.round(valueOfFirstLine * 20) / 20; // round to .05
            snapVerticalLine(firstLine, valueOfFirstLine);
        };

        const snapSecondLine = () => {
            valueOfSecondLine = Math.round(valueOfSecondLine * 20) / 20; // round to .05
            snapVerticalLine(secondLine, valueOfSecondLine);
        };

        firstLine.call(d3
            .drag()
            .on('drag', function onDrag(event) {
                // This avoid dragging the line outside the boundary
                event.px = clamp(event.x, boundary.left, getXByValue(valueOfSecondLine - 0.1));

                const {px: x} = event;
                const line = d3.select(this);
                moveLineAlongX(line, x);

                const value = getXValueByRatio(getXRatioByX(x));

                valueOfFirstLine = clamp(value, -1, valueOfSecondLine - 0.1);

                repaint();
            })
            .on('end', (event) => {
                const {x} = event;

                const value = getXValueByRatio(getXRatioByX(x));

                valueOfFirstLine = clamp(value, -1, valueOfSecondLine - 0.1);

                snapFirstLine(value);
                repaint();
                dispatch(updateMinSentimentThreshold(valueOfFirstLine));
            }),
        );

        secondLine.call(d3
            .drag()
            .on('drag', function onDrag(event) {
                // This avoid dragging the line outside the boundary
                event.px = clamp(event.x, getXByValue(valueOfFirstLine + 0.1), boundary.right);

                const {px: x} = event;
                const line = d3.select(this);
                moveLineAlongX(line, x);

                const value = getXValueByRatio(getXRatioByX(x));

                valueOfSecondLine = clamp(value, valueOfFirstLine + 0.1, 1);

                repaint();
            })
            .on('end', (event) => {
                const {x} = event;
                const value = getXValueByRatio(getXRatioByX(x));

                valueOfSecondLine = clamp(value, valueOfFirstLine + 0.1, 1);

                snapSecondLine(value);
                repaint();
                dispatch(updateMaxSentimentThreshold(valueOfSecondLine));
            }),
        );

        // Snap lines and repaint for the first time
        snapFirstLine();
        snapSecondLine();
        repaint();

        container.appendChild(svg.node());

        return () => {
            container.removeChild(svg.node());
        };

        // Add globalWidth to re-render the SVG
    }, [dispatch, scores, globalWidth]);

    return (
        <div
            style={{
                height: 500,
            }}
            ref={mergedRef}
            // u-overflowHidden to let the useEffect always use the exact dimension of this ref
            className={classNames(
                'u-flexGrow1 u-flexShrink1 u-overflowHidden u-widthFull',
                'u-flex u-justifyContentCenter',
            )}
        />
    );
};

export default SentimentBarChart;
