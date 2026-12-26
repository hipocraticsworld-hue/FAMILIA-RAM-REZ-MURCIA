(function () {
  const config = window.SITE_CONFIG || {};
  const setText = (id, value) => {
    const node = document.getElementById(id);
    if (node && typeof value === "string" && value.trim()) node.textContent = value;
  };
  const appendText = (parent, tag, className, value) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    node.textContent = value;
    parent.append(node);
    return node;
  };

  setText("brand-name", config.nombreCorto);
  setText("hero-title-top", config.tituloLinea1);
  setText("hero-title-bottom", config.tituloLinea2);
  setText("hero-subtitle", config.subtitulo);
  setText("hero-note", config.nota);
  setText("main-quote", config.frasePrincipal);
  setText("story-copy", config.textoHistoria);
  setText("closing-message", config.despedida);
  setText("signature", config.firma);

  const storyQuotes = document.getElementById("story-quotes");
  if (Array.isArray(config.frasesIconicas)) {
    config.frasesIconicas.forEach((phrase) => {
      appendText(storyQuotes, "blockquote", "story-quote", phrase);
    });
  }

  const adventureGrid = document.getElementById("adventure-grid");
  if (Array.isArray(config.aventuras)) {
    config.aventuras.forEach((adventure) => {
      const album = document.createElement("article");
      album.className = "adventure-album";
      appendText(album, "h3", "adventure-title", adventure.titulo);
      appendText(album, "p", "adventure-description", adventure.descripcion);

      const photoGrid = document.createElement("div");
      photoGrid.className = "adventure-photo-grid";
      if (Array.isArray(adventure.fotos) && adventure.fotos.length) {
        adventure.fotos.forEach((photo) => {
          const figure = document.createElement("figure");
          figure.className = "adventure-photo";

          const frame = document.createElement("div");
          frame.className = "adventure-photo-frame";
          const image = document.createElement("img");
          image.src = photo.archivo;
          image.alt = photo.descripcion || photo.titulo || adventure.titulo;
          image.loading = "lazy";
          image.addEventListener("load", () => frame.classList.add("has-image"));
          image.addEventListener("error", () => image.remove());
          frame.append(image);
          appendText(frame, "span", "adventure-photo-placeholder", "♡");
          figure.append(frame);

          const caption = document.createElement("figcaption");
          if (photo.titulo) appendText(caption, "strong", "", photo.titulo);
          if (photo.descripcion) appendText(caption, "p", "", photo.descripcion);
          figure.append(caption);
          photoGrid.append(figure);
        });
      } else {
        appendText(photoGrid, "p", "adventure-empty", "Añade fotos a este álbum en config.js.");
      }
      album.append(photoGrid);
      adventureGrid.append(album);
    });
  }

  const planList = document.getElementById("plan-list");
  const planProgress = document.getElementById("plan-progress");
  const planHorizons = [
    ["cortoPlazo", "Corto plazo"],
    ["medianoPlazo", "Mediano plazo"],
    ["largoPlazo", "Largo plazo"]
  ];
  let totalPlans = 0;
  if (config.planes && typeof config.planes === "object") {
    planHorizons.forEach(([key, title]) => {
      const plans = Array.isArray(config.planes[key]) ? config.planes[key] : [];
      totalPlans += plans.length;
      const group = document.createElement("section");
      group.className = "plan-horizon";
      appendText(group, "h3", "plan-horizon-title", title);
      const items = document.createElement("div");
      items.className = "plan-items";

      plans.forEach((plan, index) => {
        const item = document.createElement("label");
        item.className = "plan-item";
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        const storageKey = `familia-ramirez-murcia:plan:${plan.id || `${key}-${index}`}`;
        checkbox.checked = localStorage.getItem(storageKey) === "true";
        checkbox.addEventListener("change", () => {
          localStorage.setItem(storageKey, String(checkbox.checked));
          updatePlanProgress();
        });

        const details = document.createElement("span");
        details.className = "plan-details";
        appendText(details, "strong", "plan-title", plan.titulo);
        appendText(details, "span", "plan-date", `Fecha: ${plan.fecha || "Por definir"}`);
        if (plan.descripcion) appendText(details, "span", "plan-description", plan.descripcion);
        item.append(checkbox, details);
        items.append(item);
      });

      group.append(items);
      appendText(group, "p", "plan-horizon-progress", "");
      planList.append(group);
    });
  }
  const updatePlanProgress = () => {
    let completedPlans = 0;
    planList.querySelectorAll(".plan-horizon").forEach((group) => {
      const checkboxes = group.querySelectorAll(".plan-item input");
      const completed = group.querySelectorAll(".plan-item input:checked").length;
      completedPlans += completed;
      group.querySelector(".plan-horizon-progress").textContent =
        `${completed} de ${checkboxes.length} planes completados`;
    });
    planProgress.textContent = `${completedPlans} de ${totalPlans} planes completados`;
  };
  updatePlanProgress();

  const letterGrid = document.getElementById("letter-grid");
  if (Array.isArray(config.cartas)) {
    config.cartas.forEach((letter) => {
      const entry = document.createElement("details");
      entry.className = "letter-entry";

      const summary = document.createElement("summary");
      appendText(summary, "span", "letter-seal", "♡");
      appendText(summary, "span", "letter-title", letter.titulo);
      entry.append(summary);

      const paper = document.createElement("div");
      paper.className = "letter-paper";
      appendText(paper, "p", "", letter.texto);
      if (config.firma) appendText(paper, "span", "letter-signature", config.firma);
      entry.append(paper);
      letterGrid.append(entry);
    });
  }

  const activities = Array.isArray(config.actividades) ? config.actividades : [];
  const pendingActivities = activities.filter((activity) => activity.estado !== "completo");
  const completedActivities = activities.filter((activity) => activity.estado === "completo");
  const renderActivities = (container, items, isComplete) => {
    if (!items.length) {
      appendText(container, "p", "activity-empty", "No hay actividades en esta lista.");
      return;
    }
    items.forEach((activity) => {
      const card = document.createElement("article");
      card.className = "activity-card";
      const mark = appendText(card, "span", `activity-mark${isComplete ? " is-complete" : ""}`, isComplete ? "✓" : "");
      mark.setAttribute("aria-hidden", "true");
      const content = document.createElement("div");
      content.className = "activity-content";
      appendText(content, "span", "activity-category", activity.categoria || "Otras");
      appendText(content, "h4", "activity-title", activity.titulo);
      if (activity.descripcion) appendText(content, "p", "activity-description", activity.descripcion);
      card.append(content);
      const statusIsValid = activity.estado === "pendiente" || activity.estado === "completo";
      appendText(
        card,
        "span",
        `activity-status${statusIsValid ? "" : " is-invalid"}`,
        statusIsValid ? (isComplete ? "Completo" : "Pendiente") : "Estado no válido"
      );
      container.append(card);
    });
  };

  renderActivities(document.getElementById("pending-activities"), pendingActivities, false);
  renderActivities(document.getElementById("completed-activities"), completedActivities, true);
  document.getElementById("pending-count").textContent = pendingActivities.length;
  document.getElementById("completed-count").textContent = completedActivities.length;
  const completionPercent = activities.length
    ? Math.round((completedActivities.length / activities.length) * 100)
    : 0;
  const progressBar = document.getElementById("activity-progress-bar");
  progressBar.setAttribute("aria-valuenow", String(completionPercent));
  document.getElementById("activity-progress-fill").style.width = `${completionPercent}%`;
  document.getElementById("activity-progress").textContent =
    `${completionPercent}% completado · ${completedActivities.length} de ${activities.length} actividades`;

  const timeline = document.getElementById("timeline");
  if (Array.isArray(config.lineaDeTiempo)) {
    config.lineaDeTiempo.forEach((event) => {
      const item = document.createElement("article");
      item.className = "timeline-item";
      const copy = document.createElement("div");
      copy.className = "timeline-copy";
      appendText(copy, "span", "timeline-date", event.fecha);
      appendText(copy, "h3", "", event.evento);
      appendText(copy, "p", "", event.descripcion);
      item.append(copy);

      const photo = document.createElement("figure");
      photo.className = "timeline-photo";
      const frame = document.createElement("div");
      frame.className = "timeline-photo-frame";
      if (event.foto) {
        const image = document.createElement("img");
        image.src = event.foto;
        image.alt = `Foto relacionada con: ${event.evento}`;
        image.loading = "lazy";
        image.addEventListener("load", () => frame.classList.add("has-image"));
        image.addEventListener("error", () => image.remove());
        frame.append(image);
      }
      appendText(frame, "span", "timeline-photo-placeholder", "♡");
      photo.append(frame);
      appendText(photo, "figcaption", "", event.foto ? "Foto del recuerdo" : "Añade una foto en config.js");
      item.append(photo);
      timeline.append(item);
    });
  }

  const getMusicEmbedUrl = (link) => {
    let url;
    try {
      url = new URL(link);
    } catch {
      return null;
    }
    if (url.protocol !== "https:") return null;

    if (url.hostname === "open.spotify.com") {
      const [, type, id] = url.pathname.split("/");
      if (
        ["track", "playlist", "album", "episode", "show"].includes(type) &&
        /^[A-Za-z0-9]+$/.test(id || "")
      ) {
        return `https://open.spotify.com/embed/${type}/${id}`;
      }
    }

    const youtubeHosts = ["youtube.com", "www.youtube.com", "music.youtube.com"];
    let videoId = null;
    if (url.hostname === "youtu.be") {
      videoId = url.pathname.split("/").filter(Boolean)[0];
    } else if (youtubeHosts.includes(url.hostname)) {
      videoId = url.searchParams.get("v");
      if (!videoId) {
        const match = url.pathname.match(/^\/(?:embed|shorts)\/([^/]+)/);
        videoId = match ? match[1] : null;
      }
    }
    return /^[A-Za-z0-9_-]{11}$/.test(videoId || "")
      ? `https://www.youtube-nocookie.com/embed/${videoId}`
      : null;
  };

  const musicGrid = document.getElementById("music-grid");
  if (Array.isArray(config.musica) && config.musica.length) {
    config.musica.forEach((song) => {
      const card = document.createElement("article");
      card.className = "music-card";
      appendText(card, "h3", "", song.titulo);
      const embedUrl = getMusicEmbedUrl(song.enlace);
      if (embedUrl) {
        const player = document.createElement("iframe");
        player.src = embedUrl;
        player.title = `Reproductor: ${song.titulo}`;
        player.loading = "lazy";
        player.allow = "autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture";
        player.referrerPolicy = "strict-origin-when-cross-origin";
        player.setAttribute("allowfullscreen", "");
        card.append(player);
      } else {
        appendText(card, "p", "music-error", "Añade un enlace válido de Spotify o YouTube en config.js.");
      }
      musicGrid.append(card);
    });
  } else {
    appendText(
      musicGrid,
      "p",
      "music-empty",
      "Añade enlaces de Spotify o YouTube en la lista musica de config.js para crear nuestra banda sonora."
    );
  }

  document.getElementById("footer-year").textContent = new Date().getFullYear();
  const toggle = document.getElementById("menu-toggle");
  const nav = document.getElementById("main-nav");
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    toggle.textContent = open ? "×" : "☰";
  });
  nav.querySelectorAll("a").forEach((link) =>
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Abrir menú");
      toggle.textContent = "☰";
    })
  );
})();
