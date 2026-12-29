const JOBS = [
  {
    period: '05/2026 đến nay',
    role: 'Tech Lead tại Rencity',
    detail: 'Dẫn dắt kỹ thuật sản phẩm, từ kiến trúc hệ thống đến khi chạy thật.',
  },
  {
    period: '2024 đến nay',
    role: 'Fullstack Developer tự do',
    detail:
      'Làm website và hệ thống quản trị cho khách hàng vừa và nhỏ, nhận chọn lọc bên cạnh công việc chính.',
  },
  {
    period: '2022 đến 2023',
    role: 'Trưởng phòng kỹ thuật máy tính',
    detail: 'Quản lý hạ tầng, vận hành thiết bị và hỗ trợ kỹ thuật cho toàn bộ hệ thống.',
  },
];

export default function ExperienceSection() {
  return (
    <section className="border-y bg-surface">
      <div className="container grid gap-12 py-20 sm:py-28 lg:grid-cols-[.8fr_1.2fr]">
        <div>
          <h2 className="section-title">Kinh nghiệm</h2>
          <p className="mt-5 max-w-[42ch] leading-relaxed text-muted">
            Tôi bắt đầu từ kỹ thuật hạ tầng rồi chuyển sang viết phần mềm. Vì vậy khi thiết kế hệ
            thống, tôi luôn nghĩ tới lúc vận hành: dễ triển khai, dễ theo dõi, dễ mở rộng.
          </p>
        </div>
        <ol className="divide-y border-y">
          {JOBS.map((job) => (
            <li key={job.role} className="grid gap-x-8 gap-y-1 py-7 sm:grid-cols-[9rem_1fr]">
              <p className="pt-0.5 text-sm text-muted">{job.period}</p>
              <div>
                <h3 className="text-xl">{job.role}</h3>
                <p className="mt-2 leading-relaxed text-muted">{job.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
