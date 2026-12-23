---
layout: archive
title: "笔记历史记录"
permalink: /notes-history/
author_profile: true
---

{% include base_path %}

<style>
  /* 折叠面板样式 */
  .accordion {
    border: 1px solid #e1e4e8;
    border-radius: 6px;
    margin: 20px 0;
  }
  .accordion-header {
    padding: 12px 15px;
    background: #f6f8fa;
    cursor: pointer;
    display: flex;
    justify-content: space-between;
    font-weight: 600;
  }
  .accordion-content {
    padding: 15px;
    display: none;
  }
  .accordion.active .accordion-content {
    display: block;
  }
  
  /* 下载链接样式 */
  .download-link {
    display: inline-block;
    padding: 10px;
    background: #f5f5f5;
    border-radius: 4px;
    color: #0366d6;
    text-decoration: none;
    margin: 10px 0;
  }
  
  /* 更新日志时间轴样式 */
  .timeline {
    position: relative;
    padding-left: 30px;
  }
  .timeline:before {
    content: '';
    position: absolute;
    left: 10px;
    top: 0;
    bottom: 0;
    width: 2px;
    background: #e1e4e8;
  }
  .timeline-entry {
    position: relative;
    margin-bottom: 20px;
    padding-bottom: 10px;
    border-bottom: 1px solid #f0f0f0;
  }
  .timeline-entry:last-child {
    border-bottom: none;
    margin-bottom: 0;
  }
  .timeline-date {
    position: absolute;
    left: -30px;
    width: 22px;
    height: 22px;
    border-radius: 50%;
    background: #0366d6;
    color: white;
    text-align: center;
    line-height: 22px;
    font-size: 12px;
  }
  .timeline-content {
    margin-left: 15px;
  }
  .timeline-title {
    font-weight: 600;
    margin-bottom: 5px;
    color: #24292e;
  }
  .timeline-desc {
    color: #586069;
    font-size: 14px;
  }
  
  /* 笔记标题样式 */
  .note-title {
    color: #0366d6;
    cursor: pointer;
    text-decoration: underline;
  }
   .note-section {
    padding-top: 50px;
    margin-top: -50px;
  }
</style>


下载前请阅读[使用须知](/Attention/)。点击课程名可跳转到下载链接，展开「更新日志」查看历次修订。

## 笔记列表

1. [货币银行学](#note1)　授课老师　李明浩
2. [电子线路分析与设计](#note2)　授课老师　胡薇薇、陈江
3. [高等数学II](#note3)　授课老师　黄得
4. [普通生物学B](#note4)　授课老师　佟向军
5. [数学物理方法](#note5)　授课老师　彭超
6. [数字电路与系统设计](#note6)　授课老师　罗武
7. [中级微观经济学](#note7)　授课老师　王敏
8. [电磁学](#note8)　授课老师　韩铭
9. [高等数学I](#note9)　授课老师　黄得
10. [高等数学（合订本）](#note10)　授课老师　黄得
11. [概率论与随机过程（与概率统计B）](#note11)　授课老师　杨川川、马黎黎（+朱晓宝）
12. [计量经济学](#note12)　授课老师　张俊妮
13. [量子力学（A）](#note13)　授课老师　郭弘
14. [电动力学 B](#note14)　授课老师　李明之
15. [信号与系统](#note15)　授课老师　张泓亮、尚勇

## 下载链接

<div id="note1" class="note-section"></div>
<a href="/files/货币银行学.pdf" download class="download-link">
1.货币银行学.pdf</a>
<div class="accordion">
  <div class="accordion-header" onclick="this.parentElement.classList.toggle('active')">
    <span>笔记信息</span>
    <span>▾</span>
  </div>
  <div class="accordion-content">
    <p>国家发展研究院课程，2024-2025第一学期，讲课内容以米什金货币金融学为主，有少量老师原创内容</p>
  </div>
</div>

 <div class="accordion">
  <div class="accordion-header" onclick="this.parentElement.classList.toggle('active')">
    <span>更新日志</span>
    <span>▾</span>
  </div>
  <div class="accordion-content">
    <div class="timeline">
      <div class="timeline-entry"><div class="timeline-date">02</div><div class="timeline-content"><div class="timeline-title">修订版</div><div class="timeline-desc">2026-12-14</div><div class="timeline-desc">GPT6.3Astra进行内容修订和版式修改</div></div></div>
      <div class="timeline-entry">
        <div class="timeline-date">01</div>
        <div class="timeline-content">
          <div class="timeline-title">初始版本</div>
          <div class="timeline-desc">2025-06-01</div>
          <div class="timeline-desc">上传了一份笔记</div>
        </div>
      </div>    
       </div>
  </div>
</div>
<!-- 如果要增加词条，复制132-139行>

<!-- 电子线路分析与设计 -->

<div id="note2" class="note-section"></div>
<a href="/files/电子线路分析与设计__模拟电路部分.pdf" download class="download-link">
2.电子线路分析与设计_模拟电路部分.pdf</a>
<div class="accordion">
  <div class="accordion-header" onclick="this.parentElement.classList.toggle('active')">
    <span>笔记信息</span>
    <span>▾</span>
  </div>
  <div class="accordion-content">
    <p>信息科学技术学院ee专业：电路分析+模拟电路内容。2024-2025第一学期。本文档只有陈江老师讲述的模电部分。</p>
  </div>
</div>

 <div class="accordion">
  <div class="accordion-header" onclick="this.parentElement.classList.toggle('active')">
    <span>更新日志</span>
    <span>▾</span>
  </div>
  <div class="accordion-content">
    <div class="timeline">
      <div class="timeline-entry">
      <div class="timeline-date">02</div>
        <div class="timeline-content">
          <div class="timeline-title">第二版（美化版）</div>
          <div class="timeline-desc">2025-07-22</div>
          <div class="timeline-desc">将笔记版式进行统一，增加了两道考试例题</div>
        </div>
        <div class="timeline-date">01</div>
        <div class="timeline-content">
          <div class="timeline-title">初始版本</div>
          <div class="timeline-desc">2025-06-01</div>
          <div class="timeline-desc">上传了一份笔记</div>
        </div>
      </div>
    </div>
  </div>
</div>

<!-- 高等数学II -->

<div id="note3" class="note-section"></div>
<a href="/files/高等数学_II_.pdf" download class="download-link">
3.高等数学II[高数A、B均可用].pdf</a>
<div class="accordion">
  <div class="accordion-header" onclick="this.parentElement.classList.toggle('active')">
    <span>笔记信息</span>
    <span>▾</span>
  </div>
  <div class="accordion-content">
    <p>数院公共课高等数学下册笔记，2024-2025第二学期。含有HD老师上课讲解内容和xhm数学分析讲义中的部分例题</p>
  </div>
</div>
 
 <div class="accordion">
  <div class="accordion-header" onclick="this.parentElement.classList.toggle('active')">
    <span>更新日志</span>
    <span>▾</span>
  </div>
  <div class="accordion-content">
    <div class="timeline">
      <div class="timeline-entry"><div class="timeline-date">02</div><div class="timeline-content"><div class="timeline-title">修订版</div><div class="timeline-desc">2026-12-14</div><div class="timeline-desc">GPT6.3Astra进行内容修订和版式修改</div></div></div>
      <div class="timeline-entry">
        <div class="timeline-date">01</div>
        <div class="timeline-content">
          <div class="timeline-title">初始版本</div>
          <div class="timeline-desc">2025-06-01</div>
          <div class="timeline-desc">上传了一份笔记</div>
        </div>
      </div>
    </div>
  </div>
</div>

<!-- 普通生物学B -->

<div id="note4" class="note-section"></div>
<a href="/files/普通生物学_B.pdf" download class="download-link">
4.普通生物学(B).pdf</a>
<div class="accordion">
  <div class="accordion-header" onclick="this.parentElement.classList.toggle('active')">
    <span>笔记信息</span>
    <span>▾</span>
  </div>
  <div class="accordion-content">
    <p>通选课，2024-2025第一学期。佟向军老师的普通生物学(B)，只看PPT完全不够，一定要多听课。</p>
  </div>
</div>

 <div class="accordion">
  <div class="accordion-header" onclick="this.parentElement.classList.toggle('active')">
    <span>更新日志</span>
    <span>▾</span>
  </div>
  <div class="accordion-content">
    <div class="timeline">
      <div class="timeline-entry"><div class="timeline-date">02</div><div class="timeline-content"><div class="timeline-title">修订版</div><div class="timeline-desc">2026-12-14</div><div class="timeline-desc">GPT6.3Astra进行内容修订和版式修改</div></div></div>
      <div class="timeline-entry">
        <div class="timeline-date">01</div>
        <div class="timeline-content">
          <div class="timeline-title">初始版本</div>
          <div class="timeline-desc">2025-06-01</div>
          <div class="timeline-desc">上传了一份笔记</div>
        </div>
      </div>
    </div>
  </div>
</div>

<!-- 数学物理方法 -->

<div id="note5" class="note-section"></div>
<a href="/files/数学物理方法.pdf" download class="download-link">
5.数学物理方法.pdf</a>
<div class="accordion">
  <div class="accordion-header" onclick="this.parentElement.classList.toggle('active')">
    <span>笔记信息</span>
    <span>▾</span>
  </div>
  <div class="accordion-content">
    <p>信科彭超老师开设。2024-2025第二学期。内容较为精简，一些比较重要的内容老师也没有讲。</p>
  </div>
</div>

 <div class="accordion">
  <div class="accordion-header" onclick="this.parentElement.classList.toggle('active')">
    <span>更新日志</span>
    <span>▾</span>
  </div>
  <div class="accordion-content">
    <div class="timeline">
      <div class="timeline-entry">
        <div class="timeline-date">01</div>
        <div class="timeline-content">
          <div class="timeline-title">初始版本</div>
          <div class="timeline-desc">2025-06-01</div>
          <div class="timeline-desc">上传了一份笔记</div>
        </div>
      </div>
    </div>
  </div>
</div>

<!-- 数字电路与系统设计 -->

<div id="note6" class="note-section"></div>
<a href="/files/数字电路与系统设计.pdf" download class="download-link">
6.数字电路与系统设计.pdf</a>
<div class="accordion">
  <div class="accordion-header" onclick="this.parentElement.classList.toggle('active')">
    <span>笔记信息</span>
    <span>▾</span>
  </div>
  <div class="accordion-content">
    <p>信科ee罗武老师开设。2024-2025第二学期。强烈建议配合教材进行使用。</p>
  </div>
</div>

  <div class="accordion">
  <div class="accordion-header" onclick="this.parentElement.classList.toggle('active')">
    <span>更新日志</span>
    <span>▾</span>
  </div>
  <div class="accordion-content">
    <div class="timeline">
      <div class="timeline-entry"><div class="timeline-date">03</div><div class="timeline-content"><div class="timeline-title">修订版</div><div class="timeline-desc">2026-12-14</div><div class="timeline-desc">GPT6.3Astra进行内容修订和版式修改</div></div></div>
      <div class="timeline-entry">
        <div class="timeline-date">02</div>
        <div class="timeline-content">
          <div class="timeline-title">完整版本</div>
          <div class="timeline-desc">2025-06-02</div>
          <div class="timeline-desc">更新了第十章，第十一章内容，暂时用于小班课分享</div>
        </div>
      </div>    
      <div class="timeline-entry">
        <div class="timeline-date">01</div>
        <div class="timeline-content">
          <div class="timeline-title">初始版本</div>
          <div class="timeline-desc">2025-06-01</div>
          <div class="timeline-desc">上传了一份笔记,内容不完整，暂时用于小班课分享</div>
        </div>
      </div>
    </div>
  </div>
</div>

<!-- 中级微观经济学 -->

<div id="note7" class="note-section"></div>
<a href="/files/中级微观经济学.pdf" download class="download-link">
7.中级微观经济学.pdf</a>
<div class="accordion">
  <div class="accordion-header" onclick="this.parentElement.classList.toggle('active')">
    <span>笔记信息</span>
    <span>▾</span>
  </div>
  <div class="accordion-content">
    <p>国发院王敏老师开设。2024-2025第二学期。内容与范里安几乎一致。</p>
  </div>
</div>


<div class="accordion">
  <div class="accordion-header" onclick="this.parentElement.classList.toggle('active')">
    <span>更新日志</span>
    <span>▾</span>
  </div>
  <div class="accordion-content">
    <div class="timeline">
      <div class="timeline-entry"><div class="timeline-date">03</div><div class="timeline-content"><div class="timeline-title">图片排版修订</div><div class="timeline-desc">2026-12-15</div><div class="timeline-desc">调整图片分页与位置，修复图文错位。</div></div></div>
      <div class="timeline-entry"><div class="timeline-date">02</div><div class="timeline-content"><div class="timeline-title">修订版</div><div class="timeline-desc">2026-12-14</div><div class="timeline-desc">GPT6.3Astra进行内容修订和版式修改</div></div></div>
      <div class="timeline-entry">
        <div class="timeline-date">01</div>
        <div class="timeline-content">
          <div class="timeline-title">初始版本</div>
          <div class="timeline-desc">2025-06-01</div>
          <div class="timeline-desc">上传了一份笔记</div>
        </div>
      </div>
    </div>
  </div>
</div>

<!-- 电磁学 -->

<div id="note8" class="note-section"></div>
<a href="/files/电磁学.pdf" download class="download-link">
8.电磁学.pdf</a>
<div class="accordion">
  <div class="accordion-header" onclick="this.parentElement.classList.toggle('active')">
    <span>笔记信息</span>
    <span>▾</span>
  </div>
  <div class="accordion-content">
    <p>元培学院韩铭老师开设。2024-2025第二学期。课本是伯克利电磁学，除了相对论部分和电介质和“本地教材”有些差别外，其余内容基本一致。是我自己很喜欢的一门课程。</p>
  </div>
</div>


<div class="accordion">
  <div class="accordion-header" onclick="this.parentElement.classList.toggle('active')">
    <span>更新日志</span>
    <span>▾</span>
  </div>
  <div class="accordion-content">
    <div class="timeline">
      <div class="timeline-entry"><div class="timeline-date">03</div><div class="timeline-content"><div class="timeline-title">修订版</div><div class="timeline-desc">2026-12-14</div><div class="timeline-desc">GPT6.3Astra进行内容修订和版式修改</div></div></div>
    <div class="timeline-entry">
        <div class="timeline-date">02</div>
        <div class="timeline-content">
          <div class="timeline-title">完整版本</div>
          <div class="timeline-desc">2025-06-06</div>
          <div class="timeline-desc">补充了对磁介质的介绍</div>
        </div>
      </div>
      <div class="timeline-entry">
        <div class="timeline-date">01</div>
        <div class="timeline-content">
          <div class="timeline-title">初始版本</div>
          <div class="timeline-desc">2025-06-02</div>
          <div class="timeline-desc">上传了一份笔记，还缺最后一节课的内容</div>
        </div>
      </div>
    </div>
  </div>
</div>

<!-- 高等数学I -->

<div id="note9" class="note-section"></div>
<a href="/files/高等数学_I_.pdf" download class="download-link">
9.高等数学I.pdf</a>
<div class="accordion">
  <div class="accordion-header" onclick="this.parentElement.classList.toggle('active')">
    <span>笔记信息</span>
    <span>▾</span>
  </div>
  <div class="accordion-content">
    <p>数学科学学院黄得老师教授，覆盖课本习题和部分xhm可食用例题，尽可能向考试风格靠拢。</p>
  </div>
</div>

 <div class="accordion">
  <div class="accordion-header" onclick="this.parentElement.classList.toggle('active')">
    <span>更新日志</span>
    <span>▾</span>
  </div>
  <div class="accordion-content">
    <div class="timeline">
      <div class="timeline-entry"><div class="timeline-date">02</div><div class="timeline-content"><div class="timeline-title">修订版</div><div class="timeline-desc">2026-12-14</div><div class="timeline-desc">GPT6.3Astra进行内容修订和版式修改</div></div></div>
      <div class="timeline-entry">
        <div class="timeline-date">01</div>
        <div class="timeline-content">
          <div class="timeline-title">初始版本</div>
          <div class="timeline-desc">2025-07-22</div>
          <div class="timeline-desc">上传了一份笔记</div>
        </div>
      </div>
    </div>
  </div>
</div>


<!-- 高等数学合订 -->

<div id="note10" class="note-section"></div>
<a href="/files/高等数学_合订.pdf" download class="download-link">
10.高等数学(合订本).pdf</a>
<div class="accordion">
  <div class="accordion-header" onclick="this.parentElement.classList.toggle('active')">
    <span>笔记信息</span>
    <span>▾</span>
  </div>
  <div class="accordion-content">
    <p>数学科学学院黄得老师教授，将上面的高数I,II合并了。</p>
  </div>
</div>

 <div class="accordion">
  <div class="accordion-header" onclick="this.parentElement.classList.toggle('active')">
    <span>更新日志</span>
    <span>▾</span>
  </div>
  <div class="accordion-content">
    <div class="timeline">
      <div class="timeline-entry"><div class="timeline-date">02</div><div class="timeline-content"><div class="timeline-title">修订版</div><div class="timeline-desc">2026-12-14</div><div class="timeline-desc">GPT6.3Astra进行内容修订和版式修改</div></div></div>
      <div class="timeline-entry">
        <div class="timeline-date">01</div>
        <div class="timeline-content">
          <div class="timeline-title">初始版本</div>
          <div class="timeline-desc">2025-07-22</div>
          <div class="timeline-desc">上传了一份笔记</div>
        </div>
      </div>
    </div>
  </div>
</div>

<div id="note11" class="note-section"></div>
<a href="/files/概率统计.pdf" download class="download-link">11.概率论与随机过程（与概率统计B）.pdf</a>
<div class="accordion"><div class="accordion-header" onclick="this.parentElement.classList.toggle('active')"><span>笔记信息</span><span>▾</span></div><div class="accordion-content"><p>概率论、统计推断、马尔可夫过程与排队问题。80 页。</p></div></div>
<div class="accordion"><div class="accordion-header" onclick="this.parentElement.classList.toggle('active')"><span>更新日志</span><span>▾</span></div><div class="accordion-content"><div class="timeline">
      <div class="timeline-entry"><div class="timeline-date">01</div><div class="timeline-content"><div class="timeline-title">修订版</div><div class="timeline-desc">2026-12-14</div><div class="timeline-desc">GPT6.3Astra进行内容修订和版式修改</div></div></div></div></div></div>

<div id="note12" class="note-section"></div>
<a href="/files/计量经济学.pdf" download class="download-link">12.计量经济学.pdf</a>
<div class="accordion"><div class="accordion-header" onclick="this.parentElement.classList.toggle('active')"><span>笔记信息</span><span>▾</span></div><div class="accordion-content"><p>从一元回归到多元与非线性回归，含面板数据和工具变量。44 页。</p></div></div>
<div class="accordion"><div class="accordion-header" onclick="this.parentElement.classList.toggle('active')"><span>更新日志</span><span>▾</span></div><div class="accordion-content"><div class="timeline">
      <div class="timeline-entry"><div class="timeline-date">01</div><div class="timeline-content"><div class="timeline-title">修订版</div><div class="timeline-desc">2026-12-14</div><div class="timeline-desc">GPT6.3Astra进行内容修订和版式修改</div></div></div></div></div></div>

<div id="note13" class="note-section"></div>
<a href="/files/量子力学.pdf" download class="download-link">13.量子力学（A）.pdf</a>
<div class="accordion"><div class="accordion-header" onclick="this.parentElement.classList.toggle('active')"><span>笔记信息</span><span>▾</span></div><div class="accordion-content"><p>量子态演化、角动量、散射理论与微扰论。99 页。</p></div></div>
<div class="accordion"><div class="accordion-header" onclick="this.parentElement.classList.toggle('active')"><span>更新日志</span><span>▾</span></div><div class="accordion-content"><div class="timeline">
      <div class="timeline-entry"><div class="timeline-date">01</div><div class="timeline-content"><div class="timeline-title">修订版</div><div class="timeline-desc">2026-12-14</div><div class="timeline-desc">GPT6.3Astra进行内容修订和版式修改</div></div></div></div></div></div>

<div id="note14" class="note-section"></div>
<a href="/files/电动力学_B.pdf" download class="download-link">14.电动力学 B.pdf</a>
<div class="accordion"><div class="accordion-header" onclick="this.parentElement.classList.toggle('active')"><span>笔记信息</span><span>▾</span></div><div class="accordion-content"><p>含场论与张量计算、作业与考试题解、相对论力学。63 页。</p></div></div>
<div class="accordion"><div class="accordion-header" onclick="this.parentElement.classList.toggle('active')"><span>更新日志</span><span>▾</span></div><div class="accordion-content"><div class="timeline">
      <div class="timeline-entry"><div class="timeline-date">01</div><div class="timeline-content"><div class="timeline-title">修订版</div><div class="timeline-desc">2026-12-14</div><div class="timeline-desc">GPT6.3Astra进行内容修订和版式修改</div></div></div></div></div></div>

<div id="note15" class="note-section"></div>
<a href="/files/信号与系统.pdf" download class="download-link">15.信号与系统.pdf</a>
<div class="accordion"><div class="accordion-header" onclick="this.parentElement.classList.toggle('active')"><span>笔记信息</span><span>▾</span></div><div class="accordion-content"><p>全书 5 章，41 页。涵盖常见信号与相关性、连续时间系统分析、傅里叶变换和拉普拉斯变换、离散时间系统时域分析、Z 变换与 Z 域分析。</p></div></div>
<div class="accordion"><div class="accordion-header" onclick="this.parentElement.classList.toggle('active')"><span>更新日志</span><span>▾</span></div><div class="accordion-content"><div class="timeline">
      <div class="timeline-entry"><div class="timeline-date">02</div><div class="timeline-content"><div class="timeline-title">补全课程笔记</div><div class="timeline-desc">2026-12-23</div><div class="timeline-desc">补全第 3 章，新增离散时间系统时域分析和 Z 变换两章。修正图 3.3 的配图，调整图号和分页。</div></div></div>
      <div class="timeline-entry"><div class="timeline-date">01</div><div class="timeline-content"><div class="timeline-title">修订版</div><div class="timeline-desc">2026-12-14</div><div class="timeline-desc">GPT6.3Astra进行内容修订和版式修改</div></div></div></div></div></div>
