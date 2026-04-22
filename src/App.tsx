import { useState, useEffect } from 'react'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from 'chart.js'
import { Line, Bar, Doughnut } from 'react-chartjs-2'
import './App.css'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
)

interface SleepRecord {
  id: string
  date: string
  bedTime: string
  wakeTime: string
  sleepDuration: number
  sleepQuality: number
  notes: string
}

function App() {
  const [records, setRecords] = useState<SleepRecord[]>([])
  const [bedTime, setBedTime] = useState('23:00')
  const [wakeTime, setWakeTime] = useState('07:00')
  const [sleepQuality, setSleepQuality] = useState(7)
  const [notes, setNotes] = useState('')
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0])

  useEffect(() => {
    const saved = localStorage.getItem('sleepRecords')
    if (saved) {
      setRecords(JSON.parse(saved))
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('sleepRecords', JSON.stringify(records))
  }, [records])

  const calculateDuration = (bed: string, wake: string): number => {
    const [bedHour, bedMin] = bed.split(':').map(Number)
    const [wakeHour, wakeMin] = wake.split(':').map(Number)
    
    let duration = (wakeHour * 60 + wakeMin) - (bedHour * 60 + bedMin)
    if (duration < 0) {
      duration += 24 * 60
    }
    return duration / 60
  }

  const addRecord = () => {
    const duration = calculateDuration(bedTime, wakeTime)
    const newRecord: SleepRecord = {
      id: Date.now().toString(),
      date: selectedDate,
      bedTime,
      wakeTime,
      sleepDuration: duration,
      sleepQuality,
      notes
    }
    setRecords([...records, newRecord])
    setNotes('')
  }

  const deleteRecord = (id: string) => {
    setRecords(records.filter(r => r.id !== id))
  }

  const getLast7Days = () => {
    const sorted = [...records].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    return sorted.slice(-7)
  }

  const getQualityDistribution = () => {
    const distribution = { 优秀: 0, 良好: 0, 一般: 0, 较差: 0 }
    records.forEach(r => {
      if (r.sleepQuality >= 8) distribution['优秀']++
      else if (r.sleepQuality >= 6) distribution['良好']++
      else if (r.sleepQuality >= 4) distribution['一般']++
      else distribution['较差']++
    })
    return distribution
  }

  const getAverageDuration = () => {
    if (records.length === 0) return 0
    return records.reduce((sum, r) => sum + r.sleepDuration, 0) / records.length
  }

  const getAverageQuality = () => {
    if (records.length === 0) return 0
    return records.reduce((sum, r) => sum + r.sleepQuality, 0) / records.length
  }

  const last7Days = getLast7Days()
  const qualityDistribution = getQualityDistribution()

  const lineChartData = {
    labels: last7Days.map(r => r.date.slice(5)),
    datasets: [
      {
        label: '睡眠时长 (小时)',
        data: last7Days.map(r => r.sleepDuration),
        borderColor: '#60a5fa',
        backgroundColor: 'rgba(96, 165, 250, 0.1)',
        tension: 0.4,
        fill: true,
      },
      {
        label: '睡眠质量 (1-10)',
        data: last7Days.map(r => r.sleepQuality),
        borderColor: '#a78bfa',
        backgroundColor: 'rgba(167, 139, 250, 0.1)',
        tension: 0.4,
        fill: true,
      },
    ],
  }

  const barChartData = {
    labels: last7Days.map(r => r.date.slice(5)),
    datasets: [
      {
        label: '睡眠时长',
        data: last7Days.map(r => r.sleepDuration),
        backgroundColor: 'rgba(96, 165, 250, 0.8)',
        borderColor: '#60a5fa',
        borderWidth: 1,
      },
    ],
  }

  const doughnutData = {
    labels: Object.keys(qualityDistribution),
    datasets: [
      {
        data: Object.values(qualityDistribution),
        backgroundColor: [
          'rgba(74, 222, 128, 0.8)',
          'rgba(96, 165, 250, 0.8)',
          'rgba(250, 204, 21, 0.8)',
          'rgba(248, 113, 113, 0.8)',
        ],
        borderColor: [
          '#4ade80',
          '#60a5fa',
          '#facc15',
          '#f87171',
        ],
        borderWidth: 1,
      },
    ],
  }

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: {
          color: '#e2e8f0',
        },
      },
    },
    scales: {
      x: {
        ticks: {
          color: '#94a3b8',
        },
        grid: {
          color: 'rgba(148, 163, 184, 0.1)',
        },
      },
      y: {
        ticks: {
          color: '#94a3b8',
        },
        grid: {
          color: 'rgba(148, 163, 184, 0.1)',
        },
      },
    },
  }

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: {
          color: '#e2e8f0',
        },
      },
    },
  }

  return (
    <div className="app">
      <header className="header">
        <h1>睡眠质量分析</h1>
        <p>记录和分析您的睡眠质量</p>
      </header>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-value">{records.length}</div>
          <div className="stat-label">总记录数</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{getAverageDuration().toFixed(1)}h</div>
          <div className="stat-label">平均睡眠时长</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{getAverageQuality().toFixed(1)}</div>
          <div className="stat-label">平均睡眠质量</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{last7Days.length}</div>
          <div className="stat-label">近7天记录</div>
        </div>
      </div>

      <div className="input-section">
        <h2>添加睡眠记录</h2>
        <div className="input-grid">
          <div className="input-group">
            <label>日期</label>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
            />
          </div>
          <div className="input-group">
            <label>入睡时间</label>
            <input
              type="time"
              value={bedTime}
              onChange={(e) => setBedTime(e.target.value)}
            />
          </div>
          <div className="input-group">
            <label>起床时间</label>
            <input
              type="time"
              value={wakeTime}
              onChange={(e) => setWakeTime(e.target.value)}
            />
          </div>
          <div className="input-group">
            <label>睡眠质量 (1-10)</label>
            <input
              type="range"
              min="1"
              max="10"
              value={sleepQuality}
              onChange={(e) => setSleepQuality(Number(e.target.value))}
            />
            <span className="quality-value">{sleepQuality}</span>
          </div>
        </div>
        <div className="input-group">
          <label>备注</label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="记录今天的睡眠情况..."
            rows={3}
          />
        </div>
        <button className="btn-primary" onClick={addRecord}>
          添加记录
        </button>
      </div>

      {records.length > 0 && (
        <>
          <div className="charts-section">
            <h2>睡眠趋势分析</h2>
            <div className="charts-grid">
              <div className="chart-container">
                <h3>近7天睡眠趋势</h3>
                <div className="chart-wrapper">
                  <Line data={lineChartData} options={chartOptions} />
                </div>
              </div>
              <div className="chart-container">
                <h3>睡眠时长统计</h3>
                <div className="chart-wrapper">
                  <Bar data={barChartData} options={chartOptions} />
                </div>
              </div>
              <div className="chart-container">
                <h3>睡眠质量分布</h3>
                <div className="chart-wrapper doughnut">
                  <Doughnut data={doughnutData} options={doughnutOptions} />
                </div>
              </div>
            </div>
          </div>

          <div className="records-section">
            <h2>历史记录</h2>
            <div className="records-list">
              {[...records].reverse().map((record) => (
                <div key={record.id} className="record-card">
                  <div className="record-header">
                    <span className="record-date">{record.date}</span>
                    <button
                      className="btn-delete"
                      onClick={() => deleteRecord(record.id)}
                    >
                      删除
                    </button>
                  </div>
                  <div className="record-details">
                    <div className="record-item">
                      <span className="label">入睡:</span>
                      <span>{record.bedTime}</span>
                    </div>
                    <div className="record-item">
                      <span className="label">起床:</span>
                      <span>{record.wakeTime}</span>
                    </div>
                    <div className="record-item">
                      <span className="label">时长:</span>
                      <span>{record.sleepDuration.toFixed(1)} 小时</span>
                    </div>
                    <div className="record-item">
                      <span className="label">质量:</span>
                      <span className={`quality-${record.sleepQuality >= 7 ? 'good' : record.sleepQuality >= 4 ? 'medium' : 'poor'}`}>
                        {record.sleepQuality}/10
                      </span>
                    </div>
                  </div>
                  {record.notes && (
                    <div className="record-notes">{record.notes}</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  )
}

export default App
