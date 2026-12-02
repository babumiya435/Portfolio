import React from "react";
import Particles from "react-tsparticles";
import { useTheme } from "../theme/useTheme";

// Particles use the opposite colour to the theme so they stay visible against the background.
const PARTICLE_COLOR = { dark: "#ffffff", light: "#1d1633" };

function Particle() {
  const { theme } = useTheme();
  return (
    <Particles
      key={theme}
      id="tsparticles"
      params={{
        particles: {
          color: {
            value: PARTICLE_COLOR[theme],
          },
          number: {
            value: 160,
            density: {
              enable: true,
              value_area: 1500,
            },
          },
          line_linked: {
            enable: false,
            opacity: 0.03,
          },
          move: {
            direction: "right",
            speed: 0.05,
          },
          size: {
            value: 1.6,
          },
          opacity: {
            value: 0.8,
            anim: {
              enable: true,
              speed: 1,
              opacity_min: 0.15,
            },
          },
        },
        interactivity: {
          events: {
            onclick: {
              enable: true,
              mode: "push",
            },
          },
          modes: {
            push: {
              particles_nb: 1,
            },
          },
        },
        retina_detect: true,
      }}
    />
  );
}

export default Particle;
