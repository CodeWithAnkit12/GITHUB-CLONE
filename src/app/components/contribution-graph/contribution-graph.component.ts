import {
  Component,
  AfterViewInit,
  ElementRef,
  ViewChild,
  Input,
  OnChanges,
  SimpleChanges,
  OnDestroy
} from '@angular/core';
import * as echarts from 'echarts';

@Component({
  selector: 'app-contribution-graph',
  standalone: true,
  templateUrl: './contribution-graph.component.html',
  styleUrls: ['./contribution-graph.component.css'],
})
export class ContributionGraphComponent
  implements AfterViewInit, OnChanges, OnDestroy {

  @Input() username?: string;

  @ViewChild('chart', { static: true }) chartRef!: ElementRef<HTMLDivElement>;

  private chart!: echarts.ECharts;
  private resizeHandler = () => this.chart?.resize();

  totalContributions = 1753;
  year = new Date().getFullYear();

ngAfterViewInit(): void {
  // ⏳ Wait for layout to settle
  setTimeout(() => {
    this.chart = echarts.init(this.chartRef.nativeElement);

    // dummy first
    this.renderChart(this.generateDummyData());

    // IMPORTANT: force resize after init
    this.chart.resize();
  }, 0);

  window.addEventListener('resize', this.resizeHandler);
}


  ngOnChanges(changes: SimpleChanges): void {
    // ✅ Replace dummy with real data when username appears
    if (changes['username'] && this.username && this.chart) {
      this.loadRealData(this.username);
    }
  }

  ngOnDestroy(): void {
    window.removeEventListener('resize', this.resizeHandler);
    this.chart?.dispose();
  }

  /* -------------------- DATA LOADERS -------------------- */

  private async loadRealData(username: string) {
    try {
      const response = await fetch(
        `https://github-contributions-api.jogruber.de/v4/${username}`
      );
      const data = await response.json();

      const contributions = data.contributions.map((day: any) => [
        day.date,
        day.count,
      ]);

      this.totalContributions = data.total?.lastYear ?? this.totalContributions;

      this.renderChart(contributions);
    } catch (error) {
      console.error('Contribution API failed, using dummy data', error);
      this.renderChart(this.generateDummyData());
    }
  }

  private generateDummyData(): any[] {
    const start = new Date(this.year, 0, 1);
    const end = new Date(this.year, 11, 31);

    const data: any[] = [];
    const date = new Date(start);

    while (date <= end) {
      data.push([
        date.toISOString().split('T')[0],
        Math.floor(Math.random() * 5),
      ]);
      date.setDate(date.getDate() + 1);
    }

    return data;
  }

  /* -------------------- CHART -------------------- */

  private renderChart(contributions: any[]) {
    this.chart.setOption({
      tooltip: {
        formatter: (params: any) =>
          `${params.data[0]} : ${params.data[1]} contributions`,
      },
      visualMap: {
        min: 0,
        max: 10,
        type: 'piecewise',
        orient: 'horizontal',
        left: 'center',
        top: 0,
        inRange: {
          color: [
            '#ebedf0',
            '#9be9a8',
            '#40c463',
            '#30a14e',
            '#216e39',
          ],
        },
      },
      calendar: {
        top: 40,
        left: 30,
        right: 30,
        cellSize: ['auto', 14],
        range: this.year,
        itemStyle: {
          borderWidth: 2,
          borderColor: '#fff',
        },
      },
      series: [
        {
          type: 'heatmap',
          coordinateSystem: 'calendar',
          data: contributions,
        },
      ],
    });
  }
}
