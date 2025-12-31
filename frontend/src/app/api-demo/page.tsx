'use client';

import { useState, useEffect } from 'react';
import { getHello, getHealth, ApiResponse } from '../../lib/api-client';
import styles from './page.module.css';

interface HelloResponse {
  message: string;
  status: string;
}

interface HealthResponse {
  status: string;
  service: string;
}

export default function ApiDemoPage() {
  const [helloData, setHelloData] = useState<ApiResponse<HelloResponse> | null>(null);
  const [healthData, setHealthData] = useState<ApiResponse<HealthResponse> | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchHello = async () => {
    setLoading(true);
    const response = await getHello();
    setHelloData(response);
    setLoading(false);
  };

  const fetchHealth = async () => {
    setLoading(true);
    const response = await getHealth();
    setHealthData(response);
    setLoading(false);
  };

  useEffect(() => {
    // 页面加载时自动获取健康检查
    fetchHealth();
  }, []);

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>后端 API 集成演示</h1>
      <p className={styles.description}>
        这个页面演示了 Next.js 前端如何调用 Spring Boot 后端 API
      </p>

      <div className={styles.section}>
        <h2>健康检查 API</h2>
        <button onClick={fetchHealth} disabled={loading} className={styles.button}>
          {loading ? '加载中...' : '获取健康状态'}
        </button>
        {healthData && (
          <div className={styles.result}>
            {healthData.error ? (
              <div className={styles.error}>
                <strong>错误:</strong> {healthData.error}
              </div>
            ) : (
              <pre className={styles.json}>
                {JSON.stringify(healthData.data, null, 2)}
              </pre>
            )}
          </div>
        )}
      </div>

      <div className={styles.section}>
        <h2>Hello API</h2>
        <button onClick={fetchHello} disabled={loading} className={styles.button}>
          {loading ? '加载中...' : '获取 Hello 消息'}
        </button>
        {helloData && (
          <div className={styles.result}>
            {helloData.error ? (
              <div className={styles.error}>
                <strong>错误:</strong> {helloData.error}
              </div>
            ) : (
              <pre className={styles.json}>
                {JSON.stringify(helloData.data, null, 2)}
              </pre>
            )}
          </div>
        )}
      </div>

      <div className={styles.info}>
        <h3>API 配置信息</h3>
        <p>
          <strong>后端地址:</strong> {process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api'}
        </p>
        <p>
          <strong>说明:</strong> 确保后端服务正在运行（<code>npx nx serve backend</code>）
        </p>
      </div>
    </div>
  );
}

