import { Component, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
declare const Chart: any;

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class DashboardComponent implements AfterViewInit {
  ngAfterViewInit() {
    const area = document.getElementById('myAreaChart') as HTMLCanvasElement | null;
    if (area && typeof Chart !== 'undefined') {
      new Chart(area, {
        type: 'line',
        data: {
          labels: ["Mar 1","Mar 2","Mar 3","Mar 4","Mar 5","Mar 6","Mar 7","Mar 8","Mar 9","Mar 10","Mar 11","Mar 12","Mar 13"],
          datasets: [{
            label: 'Sessions',
            lineTension: 0.3,
            backgroundColor: 'rgba(2,117,216,0.2)',
            borderColor: 'rgba(2,117,216,1)',
            pointRadius: 5,
            pointBackgroundColor: 'rgba(2,117,216,1)',
            pointBorderColor: 'rgba(255,255,255,0.8)',
            pointHoverRadius: 5,
            pointHoverBackgroundColor: 'rgba(2,117,216,1)',
            pointHitRadius: 50,
            pointBorderWidth: 2,
            data: [10000,30162,26263,18394,18287,28682,31274,33259,25849,24159,32651,31984,38451]
          }]
        },
        options: {
          scales: {
            xAxes: [{ gridLines: { display: false }, ticks: { maxTicksLimit: 7 } }],
            yAxes: [{ ticks: { min: 0, max: 40000, maxTicksLimit: 5 }, gridLines: { color: 'rgba(0,0,0,.125)' } }]
          },
          legend: { display: false }
        }
      });
    }

    const bar = document.getElementById('myBarChart') as HTMLCanvasElement | null;
    if (bar && typeof Chart !== 'undefined') {
      new Chart(bar, {
        type: 'bar',
        data: {
          labels: ['January','February','March','April','May','June'],
          datasets: [{ label: 'Revenue', backgroundColor: 'rgba(2,117,216,1)', borderColor: 'rgba(2,117,216,1)', data: [4215,5312,6251,7841,9821,14984] }]
        },
        options: {
          scales: {
            xAxes: [{ gridLines: { display: false }, ticks: { maxTicksLimit: 6 } }],
            yAxes: [{ ticks: { min: 0, max: 15000, maxTicksLimit: 5 }, gridLines: { display: true } }]
          },
          legend: { display: false }
        }
      });
    }

    const pie = document.getElementById('myPieChart') as HTMLCanvasElement | null;
    if (pie && typeof Chart !== 'undefined') {
      new Chart(pie, {
        type: 'pie',
        data: { labels: ['Blue','Red','Yellow','Green'], datasets: [{ data: [12.21,15.58,11.25,8.32], backgroundColor: ['#007bff','#dc3545','#ffc107','#28a745'] }] }
      });
    }
  }
}
