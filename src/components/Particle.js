import React from "react";
import Particles from "react-tsparticles";
import { useTheme } from "../theme/useTheme";

// The dots background is dark-theme only; the light theme has a clean background.
function Particle() {
  const { theme } = useTheme();
  if (theme === "light") return null;

  return (
    <Particles
      id="tsparticles"
      params={{
        particles: {
          color: {
            value: "#ffffff",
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
