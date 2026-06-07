"use client";

import { FormEvent, useEffect, useRef, useState } from "react";

function getTodayString() {
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, "0");
  const dd = String(today.getDate()).padStart(2, "0");

  return `${yyyy}-${mm}-${dd}`;
}

export function BookingForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [minDate, setMinDate] = useState("");
  const [toast, setToast] = useState("");

  useEffect(() => {
    setMinDate(getTodayString());
  }, []);

  useEffect(() => {
    if (!toast) {
      return;
    }

    const timer = window.setTimeout(() => {
      setToast("");
    }, 3800);

    return () => window.clearTimeout(timer);
  }, [toast]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "车主");
    const service = String(data.get("service") || "洗护服务");
    const date = String(data.get("date") || "到店日期");
    const time = String(data.get("time") || "到店时段");

    setToast(`${name}，已收到 ${service} 预约：${date} ${time}。`);
    formRef.current?.reset();
    setMinDate(getTodayString());
  }

  return (
    <>
      <form className="booking-panel" id="bookingForm" ref={formRef} onSubmit={handleSubmit}>
        <div className="form-grid">
          <div className="field">
            <label htmlFor="name">姓名</label>
            <input id="name" name="name" type="text" placeholder="请输入姓名" required />
          </div>
          <div className="field">
            <label htmlFor="phone">手机</label>
            <input id="phone" name="phone" type="tel" placeholder="请输入手机号" required />
          </div>
          <div className="field">
            <label htmlFor="car">车型</label>
            <input id="car" name="car" type="text" placeholder="如：奥迪 A4L" />
          </div>
          <div className="field">
            <label htmlFor="service">服务项目</label>
            <select id="service" name="service" required defaultValue="">
              <option value="">请选择</option>
              <option>基础精洗</option>
              <option>全车焕新</option>
              <option>漆面养护</option>
              <option>玻璃镀膜雨敌</option>
            </select>
          </div>
          <div className="field">
            <label htmlFor="date">到店日期</label>
            <input id="date" name="date" type="date" min={minDate} required />
          </div>
          <div className="field">
            <label htmlFor="time">到店时段</label>
            <select id="time" name="time" required defaultValue="">
              <option value="">请选择</option>
              <option>10:00 - 12:00</option>
              <option>12:00 - 15:00</option>
              <option>15:00 - 18:00</option>
              <option>18:00 - 21:00</option>
            </select>
          </div>
          <div className="field full">
            <label htmlFor="message">备注</label>
            <textarea
              id="message"
              name="message"
              placeholder="如：有树胶、水泥点、宠物毛发等情况可提前说明"
            />
          </div>
        </div>
        <div className="form-footer">
          <p className="form-hint">当前为演示版预约表单，提交后会在页面内显示预约信息。</p>
          <button className="button button-primary" type="submit">
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M22 2 11 13"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M22 2 15 22l-4-9-9-4 20-7Z"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
            </svg>
            提交预约
          </button>
        </div>
      </form>

      <div className={`toast${toast ? " show" : ""}`} role="status" aria-live="polite">
        {toast}
      </div>
    </>
  );
}
