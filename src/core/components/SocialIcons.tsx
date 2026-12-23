interface IconProps {
  className?: string
}

export const LinkedinIcon = ({ className }: IconProps) => (
  <svg viewBox='0 0 24 24' fill='currentColor' aria-hidden='true' className={className}>
    <path d='M20.450 20.450h-3.560v-5.570c0-1.330-.020-3.040-1.850-3.040-1.850 0-2.140 1.450-2.140 2.940v5.670H9.350V9h3.410v1.560h.050c.480-.900 1.640-1.850 3.370-1.850 3.600 0 4.270 2.370 4.270 5.460v6.280zM5.340 7.430a2.060 2.060 0 1 1 0-4.130 2.060 2.060 0 0 1 0 4.130zM7.120 20.450H3.560V9h3.560v11.450zM22.220 0H1.770C.790 0 0 .770 0 1.730v20.540C0 23.230.790 24 1.770 24h20.450c.980 0 1.780-.770 1.780-1.730V1.730C24 .770 23.200 0 22.220 0z' />
  </svg>
)

export const FacebookIcon = ({ className }: IconProps) => (
  <svg viewBox='0 0 24 24' fill='currentColor' aria-hidden='true' className={className}>
    <path d='M24 12.070C24 5.400 18.630 0 12 0S0 5.400 0 12.070C0 18.100 4.390 23.100 10.130 24v-8.440H7.080v-3.490h3.050V9.410c0-3.020 1.790-4.690 4.530-4.690 1.310 0 2.680.240 2.680.240v2.970h-1.510c-1.490 0-1.960.930-1.960 1.890v2.250h3.330l-.530 3.490h-2.800V24C19.610 23.100 24 18.100 24 12.070z' />
  </svg>
)

export const InstagramIcon = ({ className }: IconProps) => (
  <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' aria-hidden='true' className={className}>
    <rect x='2' y='2' width='20' height='20' rx='5.500' />
    <circle cx='12' cy='12' r='4.500' />
    <circle cx='17.600' cy='6.400' r='1.200' fill='currentColor' stroke='none' />
  </svg>
)
