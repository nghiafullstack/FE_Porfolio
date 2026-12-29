/**
 * Ba lớp của một sản phẩm web xếp chồng: dữ liệu, API, giao diện.
 * Hiện ở phần mở đầu khi chưa tải ảnh chân dung lên trong admin.
 */
const SIZE = 220;
// Phép chiếu isometric: vẽ mặt phẳng như bình thường rồi nghiêng cả nhóm
const iso = (y: number) => `matrix(.866 .5 -.866 .5 205 ${y})`;

function Slab({ y, stroke }: { y: number; stroke: string }) {
  return (
    <>
      <rect
        width={SIZE}
        height={SIZE}
        rx="10"
        transform={iso(y + 12)}
        fill="#07080c"
        stroke={stroke}
        strokeOpacity=".35"
      />
      <rect width={SIZE} height={SIZE} rx="10" transform={iso(y)} fill="#14161f" stroke={stroke} />
    </>
  );
}

function Label({ y, children }: { y: number; children: string }) {
  return (
    <>
      <path d={`M398 ${y}h34`} stroke="#fff" strokeOpacity=".3" />
      <text x="442" y={y + 5} fill="#fff" fillOpacity=".8" fontSize="16">
        {children}
      </text>
    </>
  );
}

export default function LayerDiagram() {
  return (
    <svg viewBox="0 0 530 545" className="h-auto w-full" aria-hidden>
      <g>
        <Slab y={300} stroke="#5d6b80" />
        <g transform={iso(300)} fill="none" stroke="#5d6b80">
          <path d="M20 60h180M20 95h180M20 130h180M20 165h180M80 24v172M140 24v172" />
          <rect x="20" y="24" width="180" height="172" rx="4" />
        </g>
        <Label y={410}>Dữ liệu</Label>
      </g>

      <g>
        <Slab y={155} stroke="#cfe8fb" />
        <g transform={iso(155)} stroke="#cfe8fb" strokeWidth="5" strokeLinecap="round">
          <path
            d="M30 40h50M46 66h96M46 92h70M46 118h112M46 144h52M30 170h18"
            strokeOpacity=".75"
          />
        </g>
        <Label y={265}>API</Label>
      </g>

      <g>
        <Slab y={10} stroke="#ff8fae" />
        <g transform={iso(10)}>
          <path d="M24 34h70" stroke="#fff" strokeWidth="10" strokeLinecap="round" />
          <path
            d="M24 62h150M24 80h120"
            stroke="#fff"
            strokeOpacity=".35"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <rect x="20" y="104" width="180" height="42" rx="6" fill="#fff" fillOpacity=".08" />
          <rect x="112" y="162" width="88" height="34" rx="7" fill="#ff7a9f" />
        </g>
        <Label y={120}>Giao diện</Label>
      </g>
    </svg>
  );
}
