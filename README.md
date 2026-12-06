# 3D Scrolling Portfolio

Portfólio em 3D com animação controlada por scroll, feito com React Three Fiber e GSAP.

A casa de 3 andares se monta conforme a página rola: a câmera sobe pelos andares enquanto o
escritório gira e cada piso (biblioteca e sótão) desliza para o lugar.

![preview](https://img.shields.io/badge/stack-R3F%20%2B%20GSAP-blueviolet)

## Stack

- [React 19](https://react.dev) + [Vite](https://vite.dev)
- [@react-three/fiber](https://github.com/pmndrs/react-three-fiber) / [@react-three/drei](https://github.com/pmndrs/drei)
- [three.js](https://threejs.org)
- [GSAP](https://gsap.com) — timeline escrubada pelo scroll
- [Tailwind CSS v4](https://tailwindcss.com) — overlay HTML

## Como rodar

```bash
npm install
npm run dev
```

## Como funciona

`ScrollControls` (drei) expõe `scroll.offset` (0 → 1). Em `src/components/Office.jsx` uma
timeline do GSAP é criada pausada e, a cada frame, avançada manualmente:

```js
tl.current.seek(scroll.offset * tl.current.duration());
```

A timeline inteira é criada dentro de um `gsap.context()` e revertida no cleanup do efeito.
Sem isso o StrictMode do React monta o componente duas vezes, a timeline é construída
duas vezes e os `from()` da segunda passada gravam os valores já deslocados como destino —
o que deixa os andares travados fora do lugar.

O overlay (`src/components/Overlay.jsx`) usa `<Scroll html>` e calcula a opacidade de cada
seção com `scroll.range()` / `scroll.curve()`.

## Modelo 3D

`public/models/WawaOffice.glb` e o arquivo original do Blender `public/models/WawaOffice.blend`
são de [Wawa Sensei](https://github.com/wass08/r3f-scrolling-animation-tutorial), autor do
tutorial que serviu de base para este projeto.

## Créditos

Baseado no tutorial [React Three Fiber Scroll Animations](https://www.youtube.com/watch?v=pXpckHDDNYo)
de Wawa Sensei ([wass08/r3f-scrolling-animation-tutorial](https://github.com/wass08/r3f-scrolling-animation-tutorial)).
