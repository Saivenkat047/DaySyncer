// src/components/LineChartComponent.js
import React, { useEffect, useRef } from 'react';
import { Dimensions, ScrollView, View } from 'react-native';
import { LineChart } from 'react-native-chart-kit';

const screenWidth = Dimensions.get('window').width;

const LineChartComponent = ({ data = [], startDate }) => {
  const scrollRef = useRef(null);

  useEffect(() => {
    // scroll a tick later to ensure content width settled
    const t = setTimeout(() => {
      if (scrollRef.current && scrollRef.current.scrollToEnd) {
        scrollRef.current.scrollToEnd({ animated: false });
      }
    }, 50);
    return () => clearTimeout(t);
  }, [data]);

  // Function to generate values
  const generateValues = (dataArr = [], start) => {
    // if no data, create one point for start
    const dateSet = new Set(dataArr || []);
    const safeStart = start || new Date().toISOString().split('T')[0];

    // determine lastDate: either max of dataArr or today
    const lastDate = new Date().toISOString().split('T')[0];
    // let lastDate;
    // if ((dataArr || []).length > 0) {
    //   lastDate = new Date(Math.max(...dataArr.map((d) => new Date(d).getTime())));
    // } else {
    //   lastDate = new Date(safeStart);
    // }

    const values = [];
    let currentDate = new Date(safeStart);
    // ensure we stop at lastDate
    let prevValue = dateSet.has(safeStart) ? 5 : 0;

    // limit number of points to avoid huge chart (safety)
    const maxPoints = 180;
    let steps = 0;

    while (currentDate <= new Date(lastDate) && steps < maxPoints) {
      const dateStr = currentDate.toISOString().split('T')[0];

      if (dateStr === safeStart && values.length === 0) {
        values.push(prevValue);
      } else if (dateSet.has(dateStr)) {
        prevValue += 5;
        values.push(prevValue);
      } else {
        prevValue = Math.max(prevValue - 5, 0);
        values.push(prevValue);
      }

      currentDate.setDate(currentDate.getDate() + 1);
      steps++;
    }

    // if no points (edge), add one point
    if (values.length === 0) values.push(0);

    return values;
  };

  // Generate chart values
  const chartValues = generateValues(data, startDate);

  // Generate labels (dates for x-axis)
  const generateLabels = (start, length) => {
    const labels = [];
    let currentDate = new Date(start || new Date().toISOString().split('T')[0]);
    const optionsMonthDay = { month: 'short', day: '2-digit' };

    for (let i = 0; i < length; i++) {
      labels.push(currentDate.toLocaleDateString('en-US', optionsMonthDay)); // e.g., Nov 12
      currentDate.setDate(currentDate.getDate() + 1);
    }

    return labels;
  };

  const chartLabels = generateLabels(startDate || new Date().toISOString().split('T')[0], chartValues.length);

  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} ref={scrollRef}>
      <View style={{ }}>
        <LineChart
          data={{
            labels: chartLabels,
            datasets: [{ data: chartValues }],
          }}
          width={Math.max(screenWidth, chartLabels.length * 48)} // width per point
          height={250}
          withDots={false}
          withInnerLines={false}
          withVerticalLines={false}
          withHorizontalLines={false}
          withHorizontalLabels={false}
          chartConfig={{
            backgroundColor: '#0b1220',
            backgroundGradientFrom: '#071428',
            backgroundGradientTo: '#071428',
            decimalPlaces: 0,
            color: (opacity = 1) => `rgba(96, 165, 250, ${opacity})`, // bluish line
            labelColor: (opacity = 1) => `rgba(230, 238, 248, ${opacity})`, // light labels for dark bg
            style: { borderRadius: 16 },
          }}
          style={{
            marginVertical: 8,
            borderRadius: 16,
          }}
          bezier
        />
      </View>
    </ScrollView>
  );
};

export default LineChartComponent;
