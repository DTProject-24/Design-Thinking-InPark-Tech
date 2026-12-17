    // Standardised Campus Route & Landmark Matrix (Gates 1 & 2 across Areas A, B, C)
    const ROUTE_MATRIX = {
      'Gate 1|Area A': {
        code: 'G1-R1-A',
        colorName: 'Blue',
        hex: '#2563EB',
        bgClass: 'bg-blue-100 border-blue-400 text-blue-900',
        pillClass: 'bg-blue-100 text-blue-800 border-blue-300',
        landmark: 'Near Hostel Block',
        reversePath: 'Area A → Hostel Block → Gate 1',
        entrySvgPath: 'M 95 45 L 95 140 L 115 140 L 115 215 L 165 215',
        exitSvgPath: 'M 165 215 L 115 215 L 115 140 L 95 140 L 95 45'
      },
      'Gate 1|Area B': {
        code: 'G1-R2-B',
        colorName: 'Amber',
        hex: '#D97706',
        bgClass: 'bg-amberbrand-100 border-amberbrand-400 text-navy-900',
        pillClass: 'bg-amberbrand-100 text-amberbrand-600 border-amberbrand-400',
        landmark: 'via Main Block',
        reversePath: 'Area B → Main Block → Gate 1',
        entrySvgPath: 'M 95 45 L 95 140 L 350 140 L 350 175',
        exitSvgPath: 'M 350 175 L 350 140 L 95 140 L 95 45'
      },
      'Gate 1|Area C': {
        code: 'G1-R3-C',
        colorName: 'Green',
        hex: '#059669',
        bgClass: 'bg-emerald-100 border-emerald-400 text-emerald-950',
        pillClass: 'bg-emerald-100 text-emerald-800 border-emerald-300',
        landmark: 'Past Food Court',
        reversePath: 'Area C → Food Court → Gate 1',
        entrySvgPath: 'M 95 45 L 95 140 L 585 140 L 585 215 L 540 215',
        exitSvgPath: 'M 540 215 L 585 215 L 585 140 L 95 140 L 95 45'
      },
      'Gate 2|Area A': {
        code: 'G2-R1-A',
        colorName: 'Blue',
        hex: '#2563EB',
        bgClass: 'bg-blue-100 border-blue-400 text-blue-900',
        pillClass: 'bg-blue-100 text-blue-800 border-blue-300',
        landmark: 'via Auditorium Road',
        reversePath: 'Area A → Auditorium Road → Gate 2',
        entrySvgPath: 'M 605 385 L 605 290 L 115 290 L 115 215 L 165 215',
        exitSvgPath: 'M 165 215 L 115 215 L 115 290 L 605 290 L 605 385'
      },
      'Gate 2|Area B': {
        code: 'G2-R2-B',
        colorName: 'Amber',
        hex: '#D97706',
        bgClass: 'bg-amberbrand-100 border-amberbrand-400 text-navy-900',
        pillClass: 'bg-amberbrand-100 text-amberbrand-600 border-amberbrand-400',
        landmark: 'Near Playground',
        reversePath: 'Area B → Playground → Gate 2',
        entrySvgPath: 'M 605 385 L 605 290 L 350 290 L 350 253',
        exitSvgPath: 'M 350 253 L 350 290 L 605 290 L 605 385'
      },
      'Gate 2|Area C': {
        code: 'G2-R3-C',
        colorName: 'Green',
        hex: '#059669',
        bgClass: 'bg-emerald-100 border-emerald-400 text-emerald-950',
        pillClass: 'bg-emerald-100 text-emerald-800 border-emerald-300',
        landmark: 'Direct East Connector',
        reversePath: 'Area C → East Connector → Gate 2',
        entrySvgPath: 'M 605 385 L 605 290 L 585 290 L 585 215 L 540 215',
        exitSvgPath: 'M 540 215 L 585 215 L 585 290 L 605 290 L 605 385'
      }
    };

    const AREAS = {
      'Area A': { label: 'Area A', subs: ['A1', 'A2', 'A3', 'A4'], landmarkHint: 'Hostel / Auditorium' },
      'Area B': { label: 'Area B', subs: ['B1', 'B2', 'B3', 'B4'], landmarkHint: 'Main Block / Playground' },
      'Area C': { label: 'Area C', subs: ['C1', 'C2', 'C3', 'C4'], landmarkHint: 'Food Court / East Gate' }
    };

    const STORAGE_KEY = 'inpark_prototype_state_v1';

    // Default initial state (52 pre-booked plots out of 1,200 + sample active bookings)
    function createInitialState() {
      const bookedPlots = [
        // Sample realistic occupancy across subdivisions
        'A1-a003', 'A1-a014', 'A1-a027', 'A1-a042', 'A1-a068',
        'A2-a009', 'A2-a019', 'A2-a033', 'A2-a055',
        'A3-a012', 'A3-a048', 'A3-a071',
        'A4-a005', 'A4-a022', 'A4-a089',
        'B1-b004', 'B1-b017', 'B1-b029', 'B1-b051', 'B1-b064',
        'B2-b008', 'B2-b015', 'B2-b023', 'B2-b031', 'B2-b044', 'B2-b047', 'B2-b062', 'B2-b079',
        'B3-b011', 'B3-b026', 'B3-b058', 'B3-b083',
        'B4-b002', 'B4-b037', 'B4-b074', 'B4-b091',
        'C1-c006', 'C1-c018', 'C1-c034', 'C1-c067',
        'C2-c013', 'C2-c028', 'C2-c049', 'C2-c082',
        'C3-c007', 'C3-c041', 'C3-c063', 'C3-c095',
        'C4-c016', 'C4-c039', 'C4-c052', 'C4-c088'
      ];

      const sampleTickets = [
        {
          bookingId: 'IPK-2026-1025',
          visitorName: 'Ponmathilakshmi V',
          vehicleNo: 'TN 38 AB 1234',
          area: 'Area B',
          subdivision: 'B2',
          plotId: 'B2-b045',
          gate: 'Gate 1',
          routeCode: 'G1-R2-B',
          landmark: 'via Main Block',
          reversePath: 'Area B → Main Block → Gate 1',
          status: 'CONFIRMED',
          timestamp: '09:00 AM'
        },
        {
          bookingId: 'IPK-2026-1024',
          visitorName: 'Priyadharshini R',
          vehicleNo: 'TN 37 CD 5678',
          area: 'Area A',
          subdivision: 'A1',
          plotId: 'A1-a014',
          gate: 'Gate 1',
          routeCode: 'G1-R1-A',
          landmark: 'Near Hostel Block',
          reversePath: 'Area A → Hostel Block → Gate 1',
          status: 'CONFIRMED',
          timestamp: '08:48 AM'
        },
        {
          bookingId: 'IPK-2026-1023',
          visitorName: 'Nitiksha S G',
          vehicleNo: 'TN 39 EF 9012',
          area: 'Area C',
          subdivision: 'C2',
          plotId: 'C2-c028',
          gate: 'Gate 2',
          routeCode: 'G2-R3-C',
          landmark: 'Direct East Connector',
          reversePath: 'Area C → East Connector → Gate 2',
          status: 'CONFIRMED',
          timestamp: '08:35 AM'
        }
      ];

      return {
        selectedArea: 'Area B',
        selectedSubdivision: 'B2',
        selectedPlot: 'B2-b045',
        selectedGate: 'Gate 1',
        bookedPlots,
        tickets: sampleTickets,
        activeTicketId: 'IPK-2026-1025',
        nextBookingSeq: 1026,
        offlineMode: false,
        mapPreviewGate: 'Gate 1',
        mapPreviewArea: 'Area B',
        mapDirection: 'entry',
        guardLogs: [
          { id: 'IPK-2026-1024', gate: 'Gate 1', route: 'G1-R1-A', plot: 'A1-a014', status: 'VALID', time: '08:50 AM' },
          { id: 'IPK-2026-1023', gate: 'Gate 2', route: 'G2-R3-C', plot: 'C2-c028', status: 'VALID', time: '08:38 AM' },
          { id: 'IPK-2026-1021', gate: 'Gate 1', route: 'G1-R2-B', plot: 'B1-b017', status: 'VALID', time: '08:22 AM' },
          { id: 'IPK-2026-1019', gate: 'Gate 1', route: 'G2-R1-A', plot: 'A2-a009', status: 'WRONG GATE', time: '08:14 AM' }
        ]
      };
    }

    let appState = loadState();

    function loadState() {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) return JSON.parse(saved);
      } catch (e) {
        console.warn('Could not read localStorage:', e);
      }
      return createInitialState();
    }

    function saveState() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
      } catch (e) {
        console.warn('Could not write localStorage:', e);
      }
    }

    // Toast notification helper (never uses alert)
    function showToast(message, type = 'success') {
      const container = document.getElementById('toast-container');
      const toast = document.createElement('div');
      const colors = type === 'success'
        ? 'bg-navy-900 text-white border-amberbrand-500'
        : type === 'warning'
        ? 'bg-amberbrand-50 text-navy-900 border-amberbrand-500'
        : 'bg-rose-600 text-white border-rose-800';

      toast.className = `pointer-events-auto rounded-xl border-l-4 px-4 py-3 shadow-lg text-xs font-semibold flex items-center justify-between gap-3 transition-all duration-300 ${colors}`;
      toast.innerHTML = `<span>${message}</span>`;
      container.appendChild(toast);

      setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(-6px)';
        setTimeout(() => toast.remove(), 300);
      }, 3200);
    }

    // Tab Navigation
    function switchTab(tabName) {
      const tabs = ['booking', 'ticket', 'map', 'guard'];
      tabs.forEach(t => {
        const view = document.getElementById(`view-${t}`);
        const btn = document.getElementById(`tab-btn-${t}`);
        if (t === tabName) {
          view.classList.remove('hidden');
          btn.className = 'tab-btn flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 py-2 px-2 rounded-xl text-xs sm:text-sm font-semibold transition bg-amberbrand-500 text-navy-900 shadow';
        } else {
          view.classList.add('hidden');
          btn.className = 'tab-btn flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 py-2 px-2 rounded-xl text-xs sm:text-sm font-semibold transition text-slate-300 hover:bg-white/10';
        }
      });

      if (tabName === 'ticket') renderTicketView();
      if (tabName === 'map') renderMapView();
      if (tabName === 'guard') renderGuardView();
    }

    // Update top header 1,200 plot availability counters
    function updateHeaderCounts() {
      const total = 1200;
      const booked = appState.bookedPlots.length;
      const available = total - booked;
      document.getElementById('header-available-count').textContent = available.toLocaleString();
      document.getElementById('header-booked-count').textContent = booked.toLocaleString();
    }

    // Render Booking Tab UI
    function renderBookingView() {
      updateHeaderCounts();

      // 1. Area Buttons
      const areaContainer = document.getElementById('area-selector');
      areaContainer.innerHTML = Object.keys(AREAS).map(areaKey => {
        const isSelected = appState.selectedArea === areaKey;
        const areaBooked = appState.bookedPlots.filter(p => p.startsWith(areaKey.split(' ')[1])).length;
        const areaAvail = 400 - areaBooked;
        return `
          <button type="button" onclick="selectArea('${areaKey}')"
            class="p-3 rounded-xl border-2 text-center transition ${
              isSelected
                ? 'border-navy-900 bg-navy-900 text-white shadow-sm'
                : 'border-slate-200 bg-slate-50 hover:border-navy-700 text-slate-800'
            }">
            <span class="block text-sm font-extrabold">${areaKey}</span>
            <span class="block text-[10px] mt-0.5 ${isSelected ? 'text-amberbrand-400' : 'text-emerald-600'} font-semibold">${areaAvail}/400 free</span>
          </button>
        `;
      }).join('');

      // 2. Subdivision Buttons
      const subContainer = document.getElementById('subdivision-selector');
      const subs = AREAS[appState.selectedArea].subs;
      subContainer.innerHTML = subs.map(sub => {
        const isSelected = appState.selectedSubdivision === sub;
        return `
          <button type="button" onclick="selectSubdivision('${sub}')"
            class="py-2 px-2 rounded-xl border-2 text-xs font-extrabold transition ${
              isSelected
                ? 'border-amberbrand-500 bg-amberbrand-100 text-navy-900'
                : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-700'
            }">
            ${sub}
            <span class="block text-[9px] font-medium text-slate-500">100 plots</span>
          </button>
        `;
      }).join('');

      // 3. Gate Selector Buttons
      const g1 = document.getElementById('gate-btn-1');
      const g2 = document.getElementById('gate-btn-2');
      if (appState.selectedGate === 'Gate 1') {
        g1.className = 'p-3.5 rounded-xl border-2 border-navy-900 bg-navy-50 text-left transition shadow-sm';
        g2.className = 'p-3.5 rounded-xl border-2 border-slate-200 bg-white hover:border-slate-300 text-left transition';
      } else {
        g2.className = 'p-3.5 rounded-xl border-2 border-navy-900 bg-navy-50 text-left transition shadow-sm';
        g1.className = 'p-3.5 rounded-xl border-2 border-slate-200 bg-white hover:border-slate-300 text-left transition';
      }

      // 4. Live Route Preview Pill
      const routeInfo = ROUTE_MATRIX[`${appState.selectedGate}|${appState.selectedArea}`];
      const previewEl = document.getElementById('live-route-preview');
      previewEl.className = `rounded-xl p-3.5 border flex items-center justify-between gap-3 ${routeInfo.bgClass}`;
      previewEl.innerHTML = `
        <div>
          <span class="text-[10px] font-bold uppercase opacity-75 block">Designated Route Code</span>
          <span class="text-base font-extrabold">${routeInfo.code} (${routeInfo.colorName})</span>
        </div>
        <div class="text-right">
          <span class="text-[10px] font-bold uppercase opacity-75 block">Campus Landmark</span>
          <span class="text-xs font-extrabold">${routeInfo.landmark}</span>
        </div>
      `;

      // 5. 100-Plot Interactive Grid
      const subPrefix = appState.selectedSubdivision.toLowerCase(); // e.g., b2
      document.getElementById('grid-title').textContent = `${appState.selectedArea} · Subdivision ${appState.selectedSubdivision} (100 Plots)`;

      const gridEl = document.getElementById('plot-grid');
      let gridHtml = '';
      for (let i = 1; i <= 100; i++) {
        const numStr = String(i).padStart(3, '0');
        const shortLabel = `${subPrefix[0]}${numStr}`; // e.g., b045
        const fullPlotId = `${appState.selectedSubdivision}-${shortLabel}`; // e.g., B2-b045
        const isBooked = appState.bookedPlots.includes(fullPlotId);
        const isSelected = appState.selectedPlot === fullPlotId;

        let btnClass = '';
        if (isSelected) {
          btnClass = 'bg-amberbrand-500 border-amberbrand-600 text-navy-900 font-extrabold ring-2 ring-amberbrand-400 scale-[1.03]';
        } else if (isBooked) {
          btnClass = 'bg-rose-100 border-rose-300 text-rose-500 cursor-not-allowed opacity-75';
        } else {
          btnClass = 'bg-emerald-50 hover:bg-emerald-100 border-emerald-400 text-emerald-900 font-semibold';
        }

        gridHtml += `
          <button type="button" ${isBooked && !isSelected ? 'disabled' : ''} onclick="selectPlot('${fullPlotId}')"
            class="py-2 px-1 rounded-lg border text-[11px] font-mono transition text-center ${btnClass}">
            ${shortLabel}
          </button>
        `;
      }
      gridEl.innerHTML = gridHtml;

      // 6. Bottom Summary Bar
      document.getElementById('summary-selection').textContent =
        `${appState.selectedArea} — ${appState.selectedPlot || 'None Selected'} · via ${appState.selectedGate}`;
      document.getElementById('summary-route-badge').textContent =
        `Route ${routeInfo.code} · ${routeInfo.landmark}`;
    }

    function selectArea(area) {
      appState.selectedArea = area;
      const defaultSub = AREAS[area].subs[0];
      appState.selectedSubdivision = defaultSub;
      // Pick first available plot in that subdivision
      const prefix = defaultSub.toLowerCase();
      for (let i = 1; i <= 100; i++) {
        const candidate = `${defaultSub}-${prefix[0]}${String(i).padStart(3, '0')}`;
        if (!appState.bookedPlots.includes(candidate)) {
          appState.selectedPlot = candidate;
          break;
        }
      }
      renderBookingView();
    }

    function selectSubdivision(sub) {
      appState.selectedSubdivision = sub;
      const prefix = sub.toLowerCase();
      for (let i = 1; i <= 100; i++) {
        const candidate = `${sub}-${prefix[0]}${String(i).padStart(3, '0')}`;
        if (!appState.bookedPlots.includes(candidate)) {
          appState.selectedPlot = candidate;
          break;
        }
      }
      renderBookingView();
    }

    function selectPlot(plotId) {
      appState.selectedPlot = plotId;
      renderBookingView();
    }

    function selectGate(gate) {
      appState.selectedGate = gate;
      renderBookingView();
    }

    // Confirm Booking & Generate Digital Ticket
    function confirmBooking() {
      const visitorName = document.getElementById('visitor-name').value.trim() || 'Campus Visitor';
      const vehicleNo = (document.getElementById('vehicle-number').value.trim() || 'TN 38 XX 0000').toUpperCase();

      if (!appState.selectedPlot) {
        showToast('Please select an available green parking plot first.', 'warning');
        return;
      }

      // Lock plot if not already locked
      if (!appState.bookedPlots.includes(appState.selectedPlot)) {
        appState.bookedPlots.push(appState.selectedPlot);
      }

      const routeInfo = ROUTE_MATRIX[`${appState.selectedGate}|${appState.selectedArea}`];
      const bookingId = `IPK-2026-${appState.nextBookingSeq++}`;
      const now = new Date();
      const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

      const newTicket = {
        bookingId,
        visitorName,
        vehicleNo,
        area: appState.selectedArea,
        subdivision: appState.selectedSubdivision,
        plotId: appState.selectedPlot,
        gate: appState.selectedGate,
        routeCode: routeInfo.code,
        landmark: routeInfo.landmark,
        reversePath: routeInfo.reversePath,
        status: 'CONFIRMED',
        timestamp: timeStr
      };

      appState.tickets.unshift(newTicket);
      appState.activeTicketId = bookingId;
      appState.mapPreviewGate = appState.selectedGate;
      appState.mapPreviewArea = appState.selectedArea;
      appState.mapDirection = 'entry';

      saveState();
      updateHeaderCounts();
      showToast(`Plot ${newTicket.plotId} locked! Ticket ${bookingId} generated.`, 'success');
      switchTab('ticket');
    }

    // Generate deterministic SVG QR pattern from Booking ID
    function generateQrSvg(text) {
      let hash = 0;
      for (let i = 0; i < text.length; i++) {
        hash = ((hash << 5) - hash) + text.charCodeAt(i);
        hash |= 0;
      }
      const size = 11;
      let rects = '';
      for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
          // Finder patterns in 3 corners
          const inTopLeft = r < 3 && c < 3;
          const inTopRight = r < 3 && c >= size - 3;
          const inBottomLeft = r >= size - 3 && c < 3;
          let filled = false;
          if (inTopLeft || inTopRight || inBottomLeft) {
            filled = true;
          } else {
            const bit = Math.abs((hash * (r + 3) * (c + 7) + r * 13 + c * 17)) % 3 === 0;
            filled = bit;
          }
          if (filled) {
            rects += `<rect x="${c * 10}" y="${r * 10}" width="9" height="9" rx="1.5" fill="#0A2463" />`;
          }
        }
      }
      return `<svg viewBox="0 0 110 110" class="w-full h-full">${rects}</svg>`;
    }

    // Render Tab 2: Digital Ticket View
    function renderTicketView() {
      const ticket = appState.tickets.find(t => t.bookingId === appState.activeTicketId) || appState.tickets[0];
      if (!ticket) return;

      document.getElementById('ticket-booking-id').textContent = ticket.bookingId;
      document.getElementById('ticket-visitor').textContent = ticket.visitorName;
      document.getElementById('ticket-vehicle').textContent = ticket.vehicleNo;
      document.getElementById('ticket-gate').textContent = ticket.gate;
      document.getElementById('ticket-plot').textContent = `${ticket.area} — ${ticket.plotId}`;
      document.getElementById('ticket-route-code').textContent = ticket.routeCode;
      document.getElementById('ticket-landmark').textContent = ticket.landmark;
      document.getElementById('ticket-reverse-route').textContent = ticket.reversePath;
      document.getElementById('ticket-timestamp').textContent = `Issued ${ticket.timestamp} · Event Pass`;
      document.getElementById('ticket-qr-svg').innerHTML = generateQrSvg(ticket.bookingId + ticket.plotId);

      // Route banner color
      const routeInfo = ROUTE_MATRIX[`${ticket.gate}|${ticket.area}`];
      const bannerEl = document.getElementById('ticket-route-banner');
      if (routeInfo) {
        bannerEl.className = `px-5 sm:px-6 py-3.5 border-b flex flex-wrap items-center justify-between gap-2 ${routeInfo.bgClass}`;
      }

      // Status badge & Release button
      const statusBadge = document.getElementById('ticket-status-badge');
      const releaseBtn = document.getElementById('release-plot-btn');
      if (ticket.status === 'EXITED') {
        statusBadge.className = 'inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-slate-500/30 text-slate-200 border border-slate-400/40';
        statusBadge.innerHTML = `<span class="w-2 h-2 rounded-full bg-slate-300"></span>EXITED · PLOT FREED`;
        releaseBtn.disabled = true;
        releaseBtn.className = 'py-3 px-4 rounded-xl bg-slate-100 text-slate-400 border border-slate-200 font-bold text-xs sm:text-sm cursor-not-allowed flex items-center justify-center gap-2';
        releaseBtn.textContent = 'Plot Already Released';
      } else {
        statusBadge.className = 'inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-emerald-500/20 text-emerald-300 border border-emerald-400/40';
        statusBadge.innerHTML = `<span class="w-2 h-2 rounded-full bg-emerald-400"></span>CONFIRMED`;
        releaseBtn.disabled = false;
        releaseBtn.className = 'py-3 px-4 rounded-xl bg-rose-50 hover:bg-rose-600 text-rose-700 hover:text-white border border-rose-200 font-bold text-xs sm:text-sm transition flex items-center justify-center gap-2';
        releaseBtn.innerHTML = `
          <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/>
          </svg>
          Simulate Exit (Release Plot)
        `;
      }

      // Sync offline toggle UI
      document.getElementById('offline-toggle').checked = appState.offlineMode;
      applyOfflineUI();
    }

    function toggleOfflineMode() {
      appState.offlineMode = document.getElementById('offline-toggle').checked;
      saveState();
      applyOfflineUI();
    }

    function applyOfflineUI() {
      const offlineBanner = document.getElementById('offline-banner');
      const offlinePill = document.getElementById('ticket-offline-pill');
      const statusText = document.getElementById('network-status-text');
      const iconBox = document.getElementById('network-indicator-icon');

      if (appState.offlineMode) {
        offlineBanner.classList.remove('hidden');
        offlinePill.classList.remove('hidden');
        statusText.textContent = 'Offline Mode · Reading Cached Ticket & Route Without Internet';
        statusText.className = 'text-xs text-amberbrand-600 font-bold';
        iconBox.className = 'w-10 h-10 rounded-xl bg-amberbrand-100 text-amberbrand-600 flex items-center justify-center';
      } else {
        offlineBanner.classList.add('hidden');
        offlinePill.classList.add('hidden');
        statusText.textContent = 'Online · Ticket & Landmark Route Synced to Local Offline Cache';
        statusText.className = 'text-xs text-emerald-700 font-medium';
        iconBox.className = 'w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center';
      }
    }

    // Release Plot on Simulated Exit
    function releaseCurrentPlot() {
      const ticket = appState.tickets.find(t => t.bookingId === appState.activeTicketId);
      if (!ticket || ticket.status === 'EXITED') return;

      ticket.status = 'EXITED';
      appState.bookedPlots = appState.bookedPlots.filter(p => p !== ticket.plotId);
      saveState();
      updateHeaderCounts();
      renderTicketView();
      renderBookingView();
      showToast(`Exit completed via ${ticket.reversePath}. Plot ${ticket.plotId} is now available again!`, 'success');
    }

    // Render Tab 3: Interactive Campus Route & Landmark Map
    function renderMapView() {
      const gate = appState.mapPreviewGate;
      const area = appState.mapPreviewArea;
      const dir = appState.mapDirection;
      const info = ROUTE_MATRIX[`${gate}|${area}`];

      // Update direction toggle buttons
      const entryBtn = document.getElementById('dir-entry-btn');
      const exitBtn = document.getElementById('dir-exit-btn');
      if (dir === 'entry') {
        entryBtn.className = 'px-3.5 py-2 rounded-lg text-xs font-bold bg-navy-900 text-white shadow transition';
        exitBtn.className = 'px-3.5 py-2 rounded-lg text-xs font-bold text-slate-700 hover:bg-white transition';
        document.getElementById('map-active-label').textContent = `${gate} → ${info.landmark} → ${area} (${info.code})`;
      } else {
        exitBtn.className = 'px-3.5 py-2 rounded-lg text-xs font-bold bg-amberbrand-500 text-navy-900 shadow transition';
        entryBtn.className = 'px-3.5 py-2 rounded-lg text-xs font-bold text-slate-700 hover:bg-white transition';
        document.getElementById('map-active-label').textContent = `REVERSE EXIT: ${info.reversePath}`;
      }

      // Color pill
      const colorPill = document.getElementById('map-color-pill');
      colorPill.textContent = `${info.colorName.toUpperCase()} ROUTE · ${info.code}`;
      colorPill.className = `text-xs font-extrabold px-3 py-1 rounded-full border ${info.pillClass}`;

      // Update SVG Path & Signboard
      const pathStr = dir === 'entry' ? info.entrySvgPath : info.exitSvgPath;
      const routePathEl = document.getElementById('svg-active-route');
      const routeBgEl = document.getElementById('svg-active-route-bg');
      routePathEl.setAttribute('d', pathStr);
      routeBgEl.setAttribute('d', pathStr);
      routePathEl.setAttribute('stroke', info.hex);
      routeBgEl.setAttribute('stroke', info.hex);

      document.getElementById('svg-signboard-text').textContent =
        dir === 'entry' ? `SIGNBOARD: ${info.code} →` : `EXIT SIGN: ← ${info.code}`;

      // Populate Reference Matrix Table
      const tbody = document.getElementById('route-matrix-body');
      tbody.innerHTML = Object.entries(ROUTE_MATRIX).map(([key, r]) => {
        const [g, a] = key.split('|');
        const isCurrent = g === gate && a === area;
        return `
          <tr onclick="previewRouteOnMap('${g}', '${a}')" class="cursor-pointer transition ${isCurrent ? 'bg-amberbrand-50 font-bold' : 'hover:bg-slate-50'}">
            <td class="py-2.5 px-3 text-navy-900 font-semibold">${g}</td>
            <td class="py-2.5 px-3"><span class="px-2 py-0.5 rounded border text-[11px] font-extrabold ${r.pillClass}">${r.code}</span></td>
            <td class="py-2.5 px-3 font-semibold text-slate-800">${a}</td>
            <td class="py-2.5 px-3 text-slate-600">${r.landmark}</td>
          </tr>
        `;
      }).join('');
    }

    function previewRouteOnMap(gate, area) {
      appState.mapPreviewGate = gate;
      appState.mapPreviewArea = area;
      renderMapView();
    }

    function setMapDirection(dir) {
      appState.mapDirection = dir;
      renderMapView();
    }

    // Render Tab 4: Security Guard Checkpoint Verifier
    function renderGuardView() {
      // Quick-scan chips for active confirmed tickets
      const activeTickets = appState.tickets.filter(t => t.status === 'CONFIRMED');
      document.getElementById('guard-stat-active').textContent = activeTickets.length;
      document.getElementById('guard-stat-verified').textContent = appState.guardLogs.length;

      const chipsEl = document.getElementById('quick-scan-chips');
      if (activeTickets.length === 0) {
        chipsEl.innerHTML = `<span class="text-xs text-slate-400">No active tickets yet — book a plot in Tab 1 first.</span>`;
      } else {
        chipsEl.innerHTML = activeTickets.map(t => `
          <button type="button" onclick="quickVerify('${t.bookingId}')"
            class="px-3 py-1.5 rounded-lg bg-navy-50 hover:bg-navy-900 hover:text-white text-navy-900 border border-navy-200 text-xs font-mono font-bold transition">
            ${t.bookingId} (${t.plotId})
          </button>
        `).join('');
      }

      // Render Guard Verification Log
      const logList = document.getElementById('guard-log-list');
      logList.innerHTML = appState.guardLogs.map(item => {
        const isValid = item.status === 'VALID';
        return `
          <div class="p-3 rounded-xl border ${isValid ? 'bg-emerald-50/60 border-emerald-200' : 'bg-rose-50/70 border-rose-200'} flex items-center justify-between gap-2 text-xs">
            <div>
              <div class="flex items-center gap-2">
                <span class="font-mono font-extrabold text-slate-900">${item.id}</span>
                <span class="px-2 py-0.5 rounded text-[10px] font-extrabold ${isValid ? 'bg-emerald-600 text-white' : 'bg-rose-600 text-white'}">${item.status}</span>
              </div>
              <p class="text-slate-600 mt-0.5">Plot <strong>${item.plot}</strong> · Route <strong>${item.route}</strong> · Checked at ${item.gate}</p>
            </div>
            <span class="text-[11px] font-medium text-slate-400 shrink-0">${item.time}</span>
          </div>
        `;
      }).join('');
    }

    function quickVerify(bookingId) {
      document.getElementById('guard-booking-input').value = bookingId;
      verifyGuardTicket();
    }

    function reverifyCurrentGuardInput() {
      const val = document.getElementById('guard-booking-input').value.trim();
      if (val) verifyGuardTicket();
    }

    function verifyGuardTicket() {
      const inputId = document.getElementById('guard-booking-input').value.trim().toUpperCase();
      const checkpointGate = document.getElementById('guard-gate-select').value;
      const resultBox = document.getElementById('guard-result-box');

      if (!inputId) {
        showToast('Enter or select a Booking ID to verify.', 'warning');
        return;
      }

      const ticket = appState.tickets.find(t => t.bookingId.toUpperCase() === inputId);
      const nowTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

      if (!ticket) {
        resultBox.className = 'rounded-2xl p-4 border-2 border-rose-500 bg-rose-50 space-y-1.5';
        resultBox.innerHTML = `
          <div class="flex items-center gap-2 text-rose-700 font-extrabold text-sm">
            <span>✕ INVALID / UNKNOWN BOOKING ID</span>
          </div>
          <p class="text-xs text-rose-800">No active reservation found for <strong>${inputId}</strong>. Direct visitor to book a plot on the IN-PARK app.</p>
        `;
        return;
      }

      if (ticket.status === 'EXITED') {
        resultBox.className = 'rounded-2xl p-4 border-2 border-slate-400 bg-slate-100 space-y-1.5';
        resultBox.innerHTML = `
          <div class="font-extrabold text-sm text-slate-800">TICKET ALREADY EXITED — ${ticket.bookingId}</div>
          <p class="text-xs text-slate-600">This pass was already used and Plot <strong>${ticket.plotId}</strong> has been released.</p>
        `;
        return;
      }

      if (ticket.gate !== checkpointGate) {
        resultBox.className = 'rounded-2xl p-4 border-2 border-amberbrand-500 bg-amberbrand-50 space-y-2';
        resultBox.innerHTML = `
          <div class="font-extrabold text-sm text-amberbrand-600">⚠ WRONG ENTRY GATE (${checkpointGate})</div>
          <p class="text-xs text-slate-800">Ticket <strong>${ticket.bookingId}</strong> (${ticket.visitorName}) is assigned to <strong>${ticket.gate}</strong> for Plot <strong>${ticket.plotId}</strong>.</p>
          <p class="text-xs font-bold text-navy-900">Guard Action: Direct vehicle to ${ticket.gate} or follow Route ${ticket.routeCode} (${ticket.landmark}).</p>
        `;
        appState.guardLogs.unshift({
          id: ticket.bookingId,
          gate: checkpointGate,
          route: ticket.routeCode,
          plot: ticket.plotId,
          status: 'WRONG GATE',
          time: nowTime
        });
        saveState();
        renderGuardView();
        return;
      }

      // Valid match!
      resultBox.className = 'rounded-2xl p-4 border-2 border-emerald-500 bg-emerald-50 space-y-2';
      resultBox.innerHTML = `
        <div class="flex items-center justify-between">
          <span class="font-extrabold text-sm text-emerald-800">✓ VALID — ALLOW ENTRY VIA ${checkpointGate.toUpperCase()}</span>
          <span class="text-xs font-mono font-bold px-2 py-0.5 rounded bg-emerald-600 text-white">${ticket.bookingId}</span>
        </div>
        <div class="text-xs text-emerald-950 space-y-1">
          <p><strong>Visitor:</strong> ${ticket.visitorName} (${ticket.vehicleNo})</p>
          <p><strong>Assigned Plot:</strong> ${ticket.area} — <strong>${ticket.plotId}</strong></p>
          <p><strong>Guard Instruction:</strong> Point driver to <strong>Route ${ticket.routeCode} (${ticket.landmark})</strong> signboards.</p>
        </div>
      `;

      appState.guardLogs.unshift({
        id: ticket.bookingId,
        gate: checkpointGate,
        route: ticket.routeCode,
        plot: ticket.plotId,
        status: 'VALID',
        time: nowTime
      });
      saveState();
      renderGuardView();
      showToast(`Verified ${ticket.bookingId} at ${checkpointGate} → Route ${ticket.routeCode}`, 'success');
    }

    // Reset Prototype to Default State
    function resetDemoData() {
      appState = createInitialState();
      saveState();
      document.getElementById('visitor-name').value = 'Ponmathilakshmi V';
      document.getElementById('vehicle-number').value = 'TN 38 AB 1234';
      document.getElementById('guard-booking-input').value = '';
      renderBookingView();
      renderTicketView();
      renderMapView();
      renderGuardView();
      showToast('Prototype reset to default sample state (1,200 plots).', 'warning');
    }

    // Initialize on load
    window.addEventListener('DOMContentLoaded', () => {
      renderBookingView();
      renderTicketView();
      renderMapView();
      renderGuardView();
    });
