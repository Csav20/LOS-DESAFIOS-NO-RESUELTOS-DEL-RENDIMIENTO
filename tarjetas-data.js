const cards = [
    // ============================================
    // VERDE - NUTRICIÓN (15 cards) - COMPLETAS
    // ============================================
    {
        id: 'N-01',
        category: 'verde',
        difficulty: 'Básica',
        title: 'Protocolo Básico de Colágeno',
        front: `
            <h4>📋 Ingredientes</h4>
            <ul>
                <li><strong>15-20g</strong> de colágeno hidrolizado</li>
                <li><strong>50mg</strong> de Vitamina C (1 naranja)</li>
                <li><strong>200-300ml</strong> de agua fría</li>
            </ul>
            
            <div class="timing-box">
                ⏰ <strong>45-60 minutos</strong> antes del entrenamiento<br>
                <small>Ventana crítica de absorción máxima</small>
            </div>
            
            <h4>📅 Frecuencia por Fase</h4>
            <div class="timeline">
                <div class="timeline-item">
                    <strong>Fase 1 (Semanas 1-4):</strong> 4×/semana
                    <div class="progress-bar">
                        <div class="progress-fill" style="--progress-value: 80%;"></div>
                    </div>
                </div>
                <div class="timeline-item">
                    <strong>Fase 2-3 (Semanas 5-12):</strong> 3×/semana
                    <div class="progress-bar">
                        <div class="progress-fill" style="--progress-value: 60%;"></div>
                    </div>
                </div>
                <div class="timeline-item">
                    <strong>Fase 4 (Mantenimiento):</strong> 2×/semana
                    <div class="progress-bar">
                        <div class="progress-fill" style="--progress-value: 40%;"></div>
                    </div>
                </div>
            </div>
            
            <div class="evidence-badge">
                ⭐ Shaw et al. 2017 | +300% síntesis colágeno | Level A
            </div>
            
            <p><strong>💰 Costo:</strong> $0.50-1.00 USD/dosis</p>
            
            <div style="text-align: center; margin-top: 10px;">
                <span class="icon-badge">💪</span>
                <span class="icon-badge">🦴</span>
                <span class="icon-badge">⚡</span>
            </div>
        `,
        back: `
            <h4>�� Seguimiento Semanal</h4>
            <p><strong>Objetivo:</strong> ≥4 sesiones/semana | Adherencia >85%</p>
            
            <table>
                <tr style="background: #f0f0f0;">
                    <th>Día</th><th>Hora</th><th>✓</th>
                </tr>
                <tr><td>Lun</td><td colspan="2"></td></tr>
                <tr><td>Mar</td><td colspan="2"></td></tr>
                <tr><td>Mié</td><td colspan="2"></td></tr>
                <tr><td>Jue</td><td colspan="2"></td></tr>
                <tr><td>Vie</td><td colspan="2"></td></tr>
            </table>
            
            <h4>🎯 Métricas de Progreso</h4>
            <ul>
                <li>VISA-P inicio: _____ puntos</li>
                <li>VISA-P semana 8: _____ puntos</li>
                <li>Mejora objetivo: ≥10 puntos</li>
                <li>Dolor matutino (0-10): _____</li>
            </ul>
            
            <div class="warning-box">
                <strong>⚠️ Notas:</strong><br>
                • No mezclar con café<br>
                • Tomar con estómago vacío<br>
                • Mantener refrigerado
            </div>
        `
    },
    {
        id: 'N-02',
        category: 'verde',
        difficulty: 'Intermedia',
        title: 'Smoothie Pre-Entreno Completo',
        front: `
            <h4>🥤 Receta Base (400ml total)</h4>
            
            <p><strong>Capa 1: Colágeno + Vit C</strong></p>
            <ul>
                <li>15-20g colágeno hidrolizado</li>
                <li>1 naranja mediana (jugo + pulpa)</li>
                <li>200ml agua fría</li>
            </ul>
            
            <p><strong>Capa 2: Energía Sostenida</strong></p>
            <ul>
                <li>1 plátano mediano (~100g)</li>
                <li>30g avena integral</li>
                <li>10g miel cruda</li>
                <li>5g semillas chía (opcional)</li>
            </ul>
            
            <div class="macro-box">
                📊 Macros: 22P | 45C | 2F = ~290 kcal<br>
                IG: Medio (55-65) | Absorción gradual
            </div>
            
            <div style="display: flex; justify-content: space-around; margin: 10px 0;">
                <div style="text-align: center;">
                    <div class="icon-badge" style="width: 50px; height: 50px; font-size: 1.5em;">🥤</div>
                    <small>Base</small>
                </div>
                <div style="text-align: center;">
                    <div class="icon-badge" style="width: 50px; height: 50px; font-size: 1.5em;">⚡</div>
                    <small>Energía</small>
                </div>
                <div style="text-align: center;">
                    <div class="icon-badge" style="width: 50px; height: 50px; font-size: 1.5em;">💪</div>
                    <small>Fuerza</small>
                </div>
            </div>
            
            <div class="timing-box">
                ⏰ <strong>60-75 minutos</strong> antes del entrenamiento<br>
                <small>Permite digestión completa sin molestias</small>
            </div>
            
            <p><strong>✅ Ideal para:</strong> Fase 1-2 | Entrenamientos AM (6-9 am) | Atletas con intolerancia a sólidos</p>
        `,
        back: `
            <h4>🔄 Variaciones por Objetivo</h4>
            
            <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin: 10px 0;">
                <div style="text-align: center; padding: 8px; background: #e8f5e9; border-radius: 8px;">
                    <div style="font-size: 1.5em;">💚</div>
                    <strong style="font-size: 0.85em;">Vegana</strong>
                    <div style="font-size: 0.75em;">60% eficacia</div>
                </div>
                <div style="text-align: center; padding: 8px; background: #fff3e0; border-radius: 8px;">
                    <div style="font-size: 1.5em;">⚡</div>
                    <strong style="font-size: 0.85em;">Low-Carb</strong>
                    <div style="font-size: 0.75em;">Fase 4</div>
                </div>
                <div style="text-align: center; padding: 8px; background: #f3e5f5; border-radius: 8px;">
                    <div style="font-size: 1.5em;">🏆</div>
                    <strong style="font-size: 0.85em;">Master 35+</strong>
                    <div style="font-size: 0.75em;">Articular</div>
                </div>
            </div>
            
            <p><strong>💚 Vegana (60% eficacia):</strong></p>
            <ul>
                <li>20g proteína de guisante</li>
                <li>5g glicina + 5g prolina</li>
                <li>Mantener vitamina C</li>
            </ul>
            
            <p><strong>⚡ Low-Carb (Fase 4):</strong></p>
            <ul>
                <li>Eliminar plátano y avena</li>
                <li>Añadir 10g MCT oil</li>
                <li>100ml leche de almendra</li>
                <li>Macros: 22P | 12C | 10F</li>
            </ul>
            
            <p><strong>🏆 Master 35+ (articular):</strong></p>
            <ul>
                <li>+3g cúrcuma en polvo</li>
                <li>+5g jengibre fresco</li>
                <li>+1000mg omega-3</li>
            </ul>
            
            <div class="warning-box">
                <strong>⚠️ Troubleshooting:</strong><br>
                • Náuseas → Reducir avena a 20g<br>
                • Bajo rendimiento → +10g carbos<br>
                • Alto costo → Usar gelatina sin sabor (70% eficacia)
            </div>
        `
    },
    {
        id: 'N-03',
        category: 'verde',
        difficulty: 'Intermedia',
        title: 'Protocolo Post-Entreno',
        front: `
            <h4>🎯 3 Objetivos Clave</h4>
            <ol>
                <li><strong>Activar mTOR</strong> → síntesis proteica máxima</li>
                <li><strong>Reponer glucógeno</strong> → recuperación energética</li>
                <li><strong>Controlar inflamación</strong> → adaptación óptima</li>
            </ol>
            
            <div class="timing-box">
                ⏰ Ventana anabólica: <strong>0-2 horas</strong> post-entreno<br>
                <small>Óptimo: dentro de 45 minutos</small>
            </div>
            
            <div class="macro-box">
                📊 Macros para atleta 70kg:<br>
                • <strong>Proteína:</strong> 28-35g (0.4-0.5g/kg)<br>
                • <strong>Carbos:</strong> 35-70g (según fase)<br>
                • <strong>Grasa:</strong> 10-15g (moderada)
            </div>
            
            <h4>💊 Suplementos Clave</h4>
            <ul>
                <li><strong>5g</strong> creatina monohidrato</li>
                <li><strong>3-6g</strong> omega-3 (EPA/DHA)</li>
                <li><strong>500mg</strong> cúrcuma (opcional)</li>
            </ul>
            
            <p><strong>🍽️ Ejemplo:</strong> 150g pollo + 200g arroz + 100g brócoli + 1 naranja</p>
        `,
        back: `
            <h4>📊 Ajuste por Fase SMT/SIR</h4>
            
            <div class="mini-chart">
                <div class="bar" style="--bar-height: 90%; background: linear-gradient(to top, var(--verde), #00B894);"></div>
                <div class="bar" style="--bar-height: 75%; background: linear-gradient(to top, var(--amarillo), #F59E0B);"></div>
                <div class="bar" style="--bar-height: 60%; background: linear-gradient(to top, var(--naranja), #FF6B35);"></div>
            </div>
            <p style="text-align: center; font-size: 0.8em; color: #666;">Fase 1-2 | Fase 3 | Fase 4</p>
            
            <p><strong>📈 Fase 1-2 (Construcción):</strong></p>
            <ul>
                <li>Carbos: 1.0-1.2g/kg (70-84g)</li>
                <li>Ratio P:C = 1:2</li>
                <li>Timing: <30 min crítico</li>
                <li>Prioridad: Volumen calórico</li>
            </ul>
            
            <p><strong>⚡ Fase 3 (Intensificación):</strong></p>
            <ul>
                <li>Carbos: 0.7-1.0g/kg (49-70g)</li>
                <li>Ratio P:C = 1:1.5</li>
                <li>+Antioxidantes (vitaminas C y E)</li>
                <li>Prioridad: Calidad proteica</li>
            </ul>
            
            <p><strong>🎯 Fase 4 (Competición):</strong></p>
            <ul>
                <li>Carbos: 0.5-0.7g/kg (35-49g)</li>
                <li>Ratio P:C = 1:1</li>
                <li>Timing: <45 min</li>
                <li>Prioridad: Recuperación rápida</li>
            </ul>
            
            <div class="warning-box">
                <strong>🚨 Señales de alerta:</strong><br>
                • Fatiga persistente → +20% carbos<br>
                • DOMS >72h → +1000mg curcumina<br>
                • Pérdida fuerza → Verificar proteína total diaria
            </div>
        `
    },
    {
        id: 'N-04',
        category: 'verde',
        difficulty: 'Básica',
        title: 'Hidratación Inteligente',
        front: `
            <h4>💧 Protocolo de Hidratación</h4>
            
            <p><strong>📊 Fórmula Base:</strong></p>
            
            <div class="timeline">
                <div class="timeline-item">
                    <strong>Pre-entreno:</strong> 5-7ml/kg (2-3h antes)
                    <div class="progress-bar">
                        <div class="progress-fill" style="--progress-value: 60%;"></div>
                    </div>
                </div>
                <div class="timeline-item">
                    <strong>Durante:</strong> 150-250ml c/15-20min
                    <div class="progress-bar">
                        <div class="progress-fill" style="--progress-value: 90%;"></div>
                    </div>
                </div>
                <div class="timeline-item">
                    <strong>Post-entreno:</strong> 150% peso perdido
                    <div class="progress-bar">
                        <div class="progress-fill" style="--progress-value: 100%;"></div>
                    </div>
                </div>
            </div>
            
            <div class="timing-box">
                ⏰ Ejemplo atleta 70kg:<br>
                <strong>Pre:</strong> 350-490ml (2-3h antes)<br>
                <strong>Intra:</strong> 600-1000ml/hora<br>
                <strong>Post:</strong> 1.5L si perdió 1kg
            </div>
            
            <h4>⚡ Electrolitos Esenciales</h4>
            
            <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin: 10px 0;">
                <div style="text-align: center; padding: 8px; background: #e3f2fd; border-radius: 8px;">
                    <div class="icon-badge" style="margin: 0 auto;">🧂</div>
                    <strong style="font-size: 0.85em;">Sodio</strong>
                    <div style="font-size: 0.75em;">300-600mg/h</div>
                </div>
                <div style="text-align: center; padding: 8px; background: #fff3e0; border-radius: 8px;">
                    <div class="icon-badge" style="margin: 0 auto;">🍌</div>
                    <strong style="font-size: 0.85em;">Potasio</strong>
                    <div style="font-size: 0.75em;">100-200mg/h</div>
                </div>
                <div style="text-align: center; padding: 8px; background: #f3e5f5; border-radius: 8px;">
                    <div class="icon-badge" style="margin: 0 auto;">💊</div>
                    <strong style="font-size: 0.85em;">Magnesio</strong>
                    <div style="font-size: 0.75em;">50-100mg/día</div>
                </div>
            </div>
            
            <div class="evidence-badge">
                ⭐ ACSM 2020 | Hidratación basada en tasa de sudoración
            </div>
        `,
        back: `
            <h4>🌡️ Test de Tasa de Sudoración</h4>
            
            <p><strong>Procedimiento:</strong></p>
            <ol>
                <li>Pesar desnudo antes del entreno</li>
                <li>Entrenar 1 hora (intensidad normal)</li>
                <li>Pesar desnudo después (secar sudor)</li>
                <li>Anotar líquido consumido</li>
            </ol>
            
            <p><strong>Cálculo:</strong></p>
            <p>(Peso inicial - Peso final + Líquido consumido) = Tasa/hora</p>
            
            <h4>🎯 Solución Casera de Electrolitos</h4>
            <ul>
                <li>1L agua filtrada</li>
                <li>1/4 cucharadita sal marina (500mg Na)</li>
                <li>1/4 cucharadita bicarbonato</li>
                <li>Jugo de 1 limón</li>
                <li>1 cucharada miel (opcional)</li>
            </ul>
            
            <div class="warning-box">
                <strong>⚠️ Señales de deshidratación:</strong>
                
                <div class="gauge" style="margin: 10px auto;">
                    <div class="gauge-needle" style="--gauge-rotation: 135deg;"></div>
                </div>
                <div style="display: flex; justify-content: space-between; font-size: 0.7em; margin-top: 5px;">
                    <span style="color: #4caf50;">✓ Hidratado</span>
                    <span style="color: #ffc107;">⚠️ Precaución</span>
                    <span style="color: #f44336;">🚫 Peligro</span>
                </div>
                
                <ul style="margin-top: 10px;">
                    <li>Orina oscura (color >4 en escala)</li>
                    <li>Sed intensa durante ejercicio</li>
                    <li>Pérdida >2% peso corporal</li>
                    <li>Calambres musculares frecuentes</li>
                </ul>
            </div>
            
            <p><strong>💰 Alternativas:</strong> Gatorade, Powerade, LMNT, Nuun</p>
        `
    },
    {
        id: 'N-05',
        category: 'verde',
        difficulty: 'Intermedia',
        title: 'Timing de Cafeína',
        front: `
            <h4>☕ Protocolo de Cafeína Estratégica</h4>
            
            <p><strong>📊 Dosis Óptima:</strong></p>
            
            <div class="mini-chart" style="height: 80px; margin: 15px 0;">
                <div class="bar" style="--bar-height: 50%; background: #81c784;"></div>
                <div class="bar" style="--bar-height: 75%; background: #ffb74d;"></div>
                <div class="bar" style="--bar-height: 95%; background: #e57373;"></div>
            </div>
            <div style="display: flex; justify-content: space-around; font-size: 0.75em; margin-bottom: 10px;">
                <span>👶 Principiante<br>2-3mg/kg</span>
                <span>🏃 Intermedio<br>3-5mg/kg</span>
                <span>👊 Avanzado<br>5-6mg/kg</span>
            </div>
            <div style="text-align: center; padding: 8px; background: #e3f2fd; border-radius: 8px; margin: 10px 0;">
                <strong>Ejemplo 70kg:</strong> 210-420mg
            </div>
            
            <div class="timing-box">
                ⏰ <strong>45-60 minutos</strong> antes del entreno<br>
                <small>Pico de concentración plasmática</small>
            </div>
            
            <h4>⚡ Beneficios Comprobados</h4>
            
            <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; margin: 10px 0;">
                <div style="text-align: center; padding: 10px; background: #e8f5e9; border-radius: 8px;">
                    <div class="icon-badge" style="margin: 0 auto;">💪</div>
                    <strong style="font-size: 0.8em;">Fuerza</strong>
                    <div style="font-size: 0.75em; color: #2e7d32;">+3-5%</div>
                </div>
                <div style="text-align: center; padding: 10px; background: #fff3e0; border-radius: 8px;">
                    <div class="icon-badge" style="margin: 0 auto;">⏱️</div>
                    <strong style="font-size: 0.8em;">Resistencia</strong>
                    <div style="font-size: 0.75em; color: #e65100;">+11%</div>
                </div>
                <div style="text-align: center; padding: 10px; background: #e3f2fd; border-radius: 8px;">
                    <div class="icon-badge" style="margin: 0 auto;">🧠</div>
                    <strong style="font-size: 0.8em;">RPE</strong>
                    <div style="font-size: 0.75em; color: #1565c0;">-5%</div>
                </div>
                <div style="text-align: center; padding: 10px; background: #f3e5f5; border-radius: 8px;">
                    <div class="icon-badge" style="margin: 0 auto;">⚡</div>
                    <strong style="font-size: 0.8em;">Potencia</strong>
                    <div style="font-size: 0.75em; color: #6a1b9a;">+4%</div>
                </div>
            </div>
            
            <div class="evidence-badge">
                ⭐ Grgic et al. 2019 | Meta-análisis 21 estudios | Level A
            </div>
        `,
        back: `
            <h4>🔄 Ciclado de Cafeína</h4>
            
            <div class="timeline">
                <div class="timeline-item">
                    <strong>Semana 1-3:</strong> Uso estratégico
                    <div class="progress-bar">
                        <div class="progress-fill" style="--progress-value: 70%; background: linear-gradient(90deg, #4caf50, #8bc34a);"></div>
                    </div>
                    <div style="font-size: 0.8em; margin-top: 5px;">
                        • Solo días pesados (3-4x/semana)<br>
                        • Dosis baja-media
                    </div>
                </div>
                <div class="timeline-item">
                    <strong>Semana 4:</strong> Descanso (wash-out)
                    <div class="progress-bar">
                        <div class="progress-fill" style="--progress-value: 0%; background: #f44336;"></div>
                    </div>
                    <div style="font-size: 0.8em; margin-top: 5px;">
                        • Cero cafeína 5-7 días<br>
                        • Resensibilización de receptores
                    </div>
                </div>
            </div>
            
            <h4>⚠️ Efectos Secundarios a Evitar</h4>
            <ul>
                <li>Jitters (temblores) → Reducir 50mg</li>
                <li>Insomnio → No después de 2pm</li>
                <li>Taquicardia → Suspender temporalmente</li>
                <li>Dependencia → Implementar ciclado</li>
            </ul>
            
            <div class="warning-box">
                <strong>🚫 Contraindicaciones:</strong><br>
                • Hipertensión no controlada<br>
                • Arritmias cardíacas<br>
                • Embarazo/lactancia<br>
                • Ansiedad severa<br>
                • Menores de 18 años
            </div>
            
            <p><strong>☕ Fuentes:</strong> Café (95mg/taza), Pre-workout (150-300mg), Cápsulas (200mg)</p>
        `
    },
    {
        id: 'N-06',
        category: 'verde',
        difficulty: 'Avanzada',
        title: 'Ciclado de Carbohidratos',
        front: `
            <h4>🔄 Estrategia Carb Cycling</h4>
            
            <p><strong>Ciclo Semanal Típico (70kg):</strong></p>
            <table>
                <tr style="background: #f0f0f0;">
                    <th>Día</th>
                    <th>Carbos</th>
                    <th>Tipo Entreno</th>
                </tr>
                <tr><td>Lun</td><td>300g (Alto)</td><td>Piernas Pesado</td></tr>
                <tr><td>Mar</td><td>150g (Bajo)</td><td>Recuperación</td></tr>
                <tr><td>Mié</td><td>250g (Medio)</td><td>Upper Intenso</td></tr>
                <tr><td>Jue</td><td>100g (Bajo)</td><td>Off/Cardio</td></tr>
                <tr><td>Vie</td><td>300g (Alto)</td><td>Lower Power</td></tr>
                <tr><td>Sáb</td><td>200g (Medio)</td><td>Skills</td></tr>
                <tr><td>Dom</td><td>100g (Bajo)</td><td>Descanso</td></tr>
            </table>
            
            <p><strong>Total semanal:</strong> 1,400g | Promedio: 200g/día</p>
        `,
        back: `
            <h4>📊 Distribución de Macros por Día</h4>
            
            <div style="display: grid; grid-template-columns: 1fr; gap: 10px; margin: 10px 0;">
                <div style="padding: 10px; background: linear-gradient(135deg, #e8f5e9, #c8e6c9); border-radius: 8px; border-left: 4px solid #4caf50;">
                    <strong>🟢 Días ALTOS (300g C):</strong>
                    <div style="font-size: 0.85em; margin-top: 5px;">
                        Proteína: 2.0g/kg (140g) | Carbos: 4.3g/kg (300g) | Grasas: 0.6g/kg (42g)<br>
                        <strong style="color: #2e7d32;">Total: ~2,250 kcal</strong>
                    </div>
                </div>
                
                <div style="padding: 10px; background: linear-gradient(135deg, #fff3e0, #ffe0b2); border-radius: 8px; border-left: 4px solid #ffb74d;">
                    <strong>🟡 Días MEDIOS (200g C):</strong>
                    <div style="font-size: 0.85em; margin-top: 5px;">
                        Proteína: 2.2g/kg (154g) | Carbos: 2.9g/kg (200g) | Grasas: 0.8g/kg (56g)<br>
                        <strong style="color: #e65100;">Total: ~1,900 kcal</strong>
                    </div>
                </div>
                
                <div style="padding: 10px; background: linear-gradient(135deg, #ffebee, #ffcdd2); border-radius: 8px; border-left: 4px solid #f44336;">
                    <strong>🔴 Días BAJOS (100g C):</strong>
                    <div style="font-size: 0.85em; margin-top: 5px;">
                        Proteína: 2.5g/kg (175g) | Carbos: 1.4g/kg (100g) | Grasas: 1.2g/kg (84g)<br>
                        <strong style="color: #c62828;">Total: ~1,750 kcal</strong>
                    </div>
                </div>
            </div>
            
            <div class="evidence-badge">
                ⭐ Objetivo: Recomposición corporal sin déficit extremo
            </div>
            
            <div class="warning-box">
                <strong>⚠️ Monitoreo obligatorio:</strong><br>
                • Peso cada 3 días<br>
                • Energía en entrenamientos<br>
                • Calidad del sueño<br>
                • Estado de ánimo
            </div>
        `
    },
    {
        id: 'N-07',
        category: 'verde',
        difficulty: 'Básica',
        title: 'Snacks Pre-Sueño',
        front: `
            <h4>🌙 Nutrición Nocturna para Recuperación</h4>
            
            <p><strong>Objetivo:</strong> Minimizar catabolismo nocturno (8h ayuno)</p>
            
            <div style="display: flex; justify-content: space-around; margin: 15px 0;">
                <div class="icon-badge">🥛</div>
                <div class="icon-badge">🥜</div>
                <div class="icon-badge">🥚</div>
                <div class="icon-badge">🥤</div>
            </div>
            <div style="display: flex; justify-content: space-around; font-size: 0.7em; margin-bottom: 15px;">
                <span>Caseína</span>
                <span>Requesón</span>
                <span>Huevos</span>
                <span>Smoothie</span>
            </div>
            
            <div class="timing-box">
                ⏰ <strong>30-60 minutos</strong> antes de dormir<br>
                <small>Proteína de digestión lenta</small>
            </div>
            
            <h4>🥛 Opción 1: Caseína Micelar</h4>
            <ul>
                <li><strong>30-40g</strong> proteína caseína</li>
                <li>150-200ml agua o leche almendras</li>
                <li>Liberación 7-8 horas</li>
                <li><strong>Macros:</strong> 30P | 3C | 1F = ~140 kcal</li>
            </ul>
            
            <h4>🥜 Opción 2: Requesón + Mantequilla Nueces</h4>
            <ul>
                <li>150g requesón bajo en grasa</li>
                <li>15g mantequilla de almendra</li>
                <li>80% caseína natural</li>
                <li><strong>Macros:</strong> 25P | 8C | 10F = ~220 kcal</li>
            </ul>
            
            <div class="evidence-badge">
                ⭐ Res et al. 2012 | +22% síntesis proteica nocturna
            </div>
        `,
        back: `
            <h4>🔬 Ciencia del Snack Nocturno</h4>
            
            <div class="timeline" style="margin: 15px 0;">
                <div class="timeline-item">
                    <strong>Hora 0-3:</strong> Digestión y absorción
                    <div class="progress-bar">
                        <div class="progress-fill" style="--progress-value: 100%; background: linear-gradient(90deg, #4caf50, #8bc34a);"></div>
                    </div>
                </div>
                <div class="timeline-item">
                    <strong>Hora 3-6:</strong> Síntesis proteica pico
                    <div class="progress-bar">
                        <div class="progress-fill" style="--progress-value: 85%; background: linear-gradient(90deg, #8bc34a, #ffb74d);"></div>
                    </div>
                </div>
                <div class="timeline-item">
                    <strong>Hora 6-8:</strong> Liberación sostenida
                    <div class="progress-bar">
                        <div class="progress-fill" style="--progress-value: 60%; background: linear-gradient(90deg, #ffb74d, #ff9800);"></div>
                    </div>
                </div>
            </div>
            
            <p><strong>Beneficios Comprobados:</strong></p>
            <ul>
                <li>↑ Síntesis proteica muscular nocturna</li>
                <li>↓ Degradación proteica (catabolismo)</li>
                <li>Mejora recuperación post-entreno</li>
                <li>Mantiene tasa metabólica basal</li>
            </ul>
            
            <h4>🍳 Opción 3: Huevos Cocidos</h4>
            <ul>
                <li>3-4 huevos enteros cocidos</li>
                <li>Digestión lenta por grasa</li>
                <li><strong>Macros:</strong> 24P | 2C | 15F = ~240 kcal</li>
            </ul>
            
            <h4>🥤 Opción 4: Smoothie Proteico Denso</h4>
            <ul>
                <li>25g caseína</li>
                <li>100g yogurt griego</li>
                <li>10g mantequilla maní</li>
                <li>Puñado de arándanos</li>
                <li><strong>Macros:</strong> 35P | 15C | 8F = ~280 kcal</li>
            </ul>
            
            <div class="warning-box">
                <strong>⚠️ Evitar:</strong><br>
                • Carbos simples (azúcar, miel)<br>
                • Porciones grandes (>300 kcal)<br>
                • Comidas grasosas pesadas<br>
                • Lácteos si eres intolerante
            </div>
            
            <p><strong>✅ Ideal para:</strong> Atletas en fase de construcción muscular | Déficits calóricos moderados</p>
        `
    },
    {
        id: 'N-08',
        category: 'verde',
        difficulty: 'Intermedia',
        title: 'Antiinflamatorios Naturales',
        front: `
            <h4>🌿 Stack Antiinflamatorio Natural</h4>
            
            <div style="display: flex; justify-content: space-around; margin: 15px 0;">
                <div class="icon-badge">🐛</div>
                <div class="icon-badge">🐟</div>
                <div class="icon-badge">🌶️</div>
                <div class="icon-badge">🍊</div>
            </div>
            <div style="display: flex; justify-content: space-around; font-size: 0.7em; margin-bottom: 15px;">
                <span>Curcumina</span>
                <span>Omega-3</span>
                <span>Jengibre</span>
                <span>Vit C</span>
            </div>
            
            <p><strong>🧪 Protocolo Base Diario:</strong></p>
            <div class="mini-chart" style="height: 100px; margin: 15px 0;">
                <div class="bar" style="--bar-height: 85%; background: #ff9800;"></div>
                <div class="bar" style="--bar-height: 100%; background: #2196f3;"></div>
                <div class="bar" style="--bar-height: 70%; background: #4caf50;"></div>
                <div class="bar" style="--bar-height: 90%; background: #ff5722;"></div>
                <div class="bar" style="--bar-height: 75%; background: #9c27b0;"></div>
            </div>
            <div style="display: grid; grid-template-columns: repeat(5, 1fr); gap: 5px; font-size: 0.65em; text-align: center;">
                <span>Curcumina<br>500-1000mg</span>
                <span>Omega-3<br>3-6g</span>
                <span>Jengibre<br>500mg</span>
                <span>Vit C<br>1000mg</span>
                <span>Vit E<br>400-800 UI</span>
            </div>
            
            <div class="timing-box">
                ⏰ <strong>Distribución:</strong><br>
                AM: Curcumina + Omega-3 + Vit C<br>
                PM: Jengibre + Omega-3 + Vit E
            </div>
            
            <h4>🎯 Beneficios Clave</h4>
            <ul>
                <li>↓ Marcadores inflamatorios (IL-6, TNF-α)</li>
                <li>↓ DOMS (dolor muscular post-entreno)</li>
                <li>↑ Recuperación entre sesiones</li>
                <li>↓ Riesgo de lesiones crónicas</li>
            </ul>
            
            <div class="evidence-badge">
                ⭐ Hewlings & Kalman 2017 | Curcumina reduce DOMS 48%
            </div>
        `,
        back: `
            <h4>🍽️ Fuentes Alimentarias Alternativas</h4>
            
            <p><strong>🐟 Omega-3 (EPA/DHA):</strong></p>
            <ul>
                <li>150g salmón salvaje = 3.5g EPA+DHA</li>
                <li>100g sardinas = 2.0g EPA+DHA</li>
                <li>100g caballa = 2.5g EPA+DHA</li>
                <li>30g nueces = 2.5g ALA (conversión baja)</li>
            </ul>
            
            <p><strong>🌶️ Curcumina Natural:</strong></p>
            <ul>
                <li>5-10g cúrcuma fresca rallada</li>
                <li>Combinar con pimienta negra (+2000% absorción)</li>
                <li>Disolver en grasa (aceite oliva/coco)</li>
            </ul>
            
            <p><strong>🫚 Jengibre Fresco:</strong></p>
            <ul>
                <li>10-20g jengibre fresco rallado</li>
                <li>Té de jengibre concentrado</li>
                <li>En smoothies o jugos</li>
            </ul>
            
            <h4>⚡ Protocolo Intensificado (Fase Lesión)</h4>
            <ul>
                <li>Curcumina: 1500-2000mg/día</li>
                <li>Omega-3: 6-9g/día (dividido)</li>
                <li>Colágeno: 20g/día (además)</li>
                <li>Vitamina C: 1500mg/día</li>
                <li>Duración: 2-4 semanas</li>
            </ul>
            
            <div class="warning-box">
                <strong>⚠️ Precauciones:</strong><br>
                • Consultar si tomas anticoagulantes<br>
                • Omega-3 puede aumentar sangrado<br>
                • Curcumina interactúa con algunos fármacos<br>
                • No sustituye tratamiento médico
            </div>
        `
    },
    {
        id: 'N-09',
        category: 'verde',
        difficulty: 'Avanzada',
        title: 'Periodización Nutricional',
        front: `
            <h4>📅 Nutrición Sincronizada con SMT/SIR</h4>
            
            <div class="mini-chart" style="height: 120px; margin: 15px 0;">
                <div class="bar" style="--bar-height: 100%; background: #4caf50;"></div>
                <div class="bar" style="--bar-height: 80%; background: #ffb74d;"></div>
                <div class="bar" style="--bar-height: 60%; background: #f44336;"></div>
            </div>
            <div style="display: flex; justify-content: space-around; font-size: 0.7em; margin-bottom: 10px;">
                <span>🟢 Fase 1-2<br>Construcción</span>
                <span>🟡 Fase 3<br>Intensificación</span>
                <span>🔴 Fase 4<br>Competición</span>
            </div>
            
            <table>
                <tr style="background: #f0f0f0;">
                    <th>Fase</th>
                    <th>Calorías</th>
                    <th>Proteína</th>
                    <th>Carbos</th>
                </tr>
                <tr>
                    <td><strong>Fase 1-2</strong><br>Construcción</td>
                    <td>+10-15%<br>TDEE</td>
                    <td>2.0-2.2g/kg</td>
                    <td>4-5g/kg</td>
                </tr>
                <tr>
                    <td><strong>Fase 3</strong><br>Intensificación</td>
                    <td>TDEE<br>±0%</td>
                    <td>2.2-2.5g/kg</td>
                    <td>3-4g/kg</td>
                </tr>
                <tr>
                    <td><strong>Fase 4</strong><br>Competición</td>
                    <td>-5-10%<br>TDEE</td>
                    <td>2.5-2.8g/kg</td>
                    <td>2-3g/kg</td>
                </tr>
            </table>
            
            <p><strong>Ejemplo atleta 70kg:</strong></p>
            <ul>
                <li><strong>TDEE:</strong> 2,800 kcal/día</li>
                <li><strong>Fase 1-2:</strong> 3,080 kcal (140P/280-350C)</li>
                <li><strong>Fase 3:</strong> 2,800 kcal (154-175P/210-280C)</li>
                <li><strong>Fase 4:</strong> 2,520 kcal (175-196P/140-210C)</li>
            </ul>
        `,
        back: `
            <h4>🔬 Ajustes Micronutricionales por Fase</h4>
            
            <div class="timeline">
                <div class="timeline-item">
                    <strong>🟢 Fase 1-2 (Anabólica):</strong>
                    <div class="progress-bar">
                        <div class="progress-fill" style="--progress-value: 100%; background: linear-gradient(90deg, #4caf50, #8bc34a);"></div>
                    </div>
                    <div style="font-size: 0.8em; margin-top: 5px;">
                        Zinc 25-30mg | Mg 400-500mg | Vit D 2000-4000 UI | Creatina 5g | Colágeno 15-20g
                    </div>
                </div>
                <div class="timeline-item">
                    <strong>🟡 Fase 3 (Alta Intensidad):</strong>
                    <div class="progress-bar">
                        <div class="progress-fill" style="--progress-value: 80%; background: linear-gradient(90deg, #ffb74d, #ffa726);"></div>
                    </div>
                    <div style="font-size: 0.8em; margin-top: 5px;">
                        Vit C 1000-2000mg | Vit E 400-800 UI | Beta-alanina 3-6g | Omega-3 6g
                    </div>
                </div>
                <div class="timeline-item">
                    <strong>🔴 Fase 4 (Peaking):</strong>
                    <div class="progress-bar">
                        <div class="progress-fill" style="--progress-value: 60%; background: linear-gradient(90deg, #f44336, #e53935);"></div>
                    </div>
                    <div style="font-size: 0.8em; margin-top: 5px;">
                        Cafeína estratégica | Bicarbonato 0.3g/kg | Beet root 500mg | BCAAs 10g
                    </div>
                </div>
            </div>
            
            <h4>📊 Monitoreo Obligatorio</h4>
            <ul>
                <li>Peso corporal 3x/semana (tendencia)</li>
                <li>Pliegues cutáneos cada 2 semanas</li>
                <li>Rendimiento en tests clave</li>
                <li>Calidad del sueño (app/tracker)</li>
                <li>Niveles de energía subjetivos (1-10)</li>
            </ul>
            
            <div class="warning-box">
                <strong>🚨 Señales ajustar:</strong><br>
                • Pérdida fuerza >5%<br>
                • Fatiga crónica >1 semana<br>
                • Sueño fragmentado persistente<br>
                • Pérdida masa muscular visible
            </div>
        `
    },
    {
        id: 'N-10',
        category: 'verde',
        difficulty: 'Básica',
        title: 'Meal Prep Semanal SMT',
        front: `
            <h4>🍱 Sistema de Preparación Semanal</h4>
            
            <div style="display: flex; justify-content: space-around; margin: 15px 0;">
                <div class="icon-badge">🍗</div>
                <div class="icon-badge">🥬</div>
                <div class="icon-badge">🥒</div>
                <div class="icon-badge">🥦</div>
            </div>
            <div style="display: flex; justify-content: space-around; font-size: 0.7em; margin-bottom: 15px;">
                <span>Proteínas</span>
                <span>Arroz</span>
                <span>Vegetales</span>
                <span>Snacks</span>
            </div>
            
            <p><strong>🗓️ Domingo (2-3 horas):</strong></p>
            
            <div class="timeline">
                <div class="timeline-item">
                    <strong>Hora 1:</strong> Proteínas + Arroz
                    <div class="progress-bar">
                        <div class="progress-fill" style="--progress-value: 90%; background: linear-gradient(90deg, #4caf50, #8bc34a);"></div>
                    </div>
                </div>
                <div class="timeline-item">
                    <strong>Hora 2:</strong> Vegetales + Porciones
                    <div class="progress-bar">
                        <div class="progress-fill" style="--progress-value: 70%; background: linear-gradient(90deg, #ffb74d, #ffa726);"></div>
                    </div>
                </div>
                <div class="timeline-item">
                    <strong>Hora 3:</strong> Containers + Etiquetas
                    <div class="progress-bar">
                        <div class="progress-fill" style="--progress-value: 100%; background: linear-gradient(90deg, #2196f3, #42a5f5);"></div>
                    </div>
                </div>
            </div>
            
            <h4>1️⃣ Proteínas (Batch Cooking)</h4>
            <ul>
                <li>2kg pechuga de pollo al horno</li>
                <li>1.5kg carne molida magra</li>
                <li>20 huevos cocidos</li>
                <li>Porciones de 150-200g</li>
            </ul>
            
            <h4>2️⃣ Carbohidratos Complejos</h4>
            <ul>
                <li>1.5kg arroz integral/blanco</li>
                <li>1kg batata/papa</li>
                <li>500g avena (raciones)</li>
                <li>500g pasta integral</li>
            </ul>
            
            <h4>3️⃣ Vegetales Pre-cortados</h4>
            <ul>
                <li>Brócoli, zanahoria, pimientos</li>
                <li>Ensaladas pre-lavadas</li>
                <li>Ajo y cebolla picados</li>
            </ul>
            
            <p><strong>📦 Containers:</strong> 10-14 recipientes herméticos (vidrio o plástico BPA-free)</p>
        `,
        back: `
            <h4>📋 Plan de 5 Días (Ejemplo)</h4>
            
            <p><strong>Comida 1 (Desayuno):</strong></p>
            <ul>
                <li>80g avena + 30g proteína whey</li>
                <li>1 plátano + 15g mantequilla maní</li>
                <li>Preparar en la mañana (5 min)</li>
            </ul>
            
            <p><strong>Comida 2 (Media mañana):</strong></p>
            <ul>
                <li>150g pollo pre-cocinado</li>
                <li>200g arroz integral</li>
                <li>150g vegetales mixtos</li>
                <li>10ml aceite oliva</li>
            </ul>
            
            <p><strong>Comida 3 (Pre-entreno):</strong></p>
            <ul>
                <li>Smoothie colágeno (ver N-02)</li>
                <li>Preparar fresco (3 min)</li>
            </ul>
            
            <p><strong>Comida 4 (Post-entreno):</strong></p>
            <ul>
                <li>200g carne molida</li>
                <li>250g papa/batata</li>
                <li>Ensalada verde</li>
                <li>1 naranja</li>
            </ul>
            
            <p><strong>Comida 5 (Cena):</strong></p>
            <ul>
                <li>150g pescado (fresco)</li>
                <li>150g vegetales al vapor</li>
                <li>100g arroz o quinoa</li>
            </ul>
            
            <h4>💡 Tips de Conservación</h4>
            <ul>
                <li>Refrigerar: 3-4 días máximo</li>
                <li>Congelar: Hasta 3 meses</li>
                <li>Etiquetar con fecha</li>
                <li>Recalentar solo una vez</li>
            </ul>
            
            <div class="warning-box">
                <strong>⚠️ Seguridad alimentaria:</strong><br>
                • Enfriar rápido tras cocinar<br>
                • No dejar >2h temperatura ambiente<br>
                • Verificar olores antes de consumir
            </div>
        `
    },
    {
        id: 'N-11',
        category: 'verde',
        difficulty: 'Intermedia',
        title: 'Stack Suplementario Esencial',
        front: `
            <h4>💊 Jerarquía de Suplementos SMT/SIR</h4>
            
            <div class="mini-chart" style="height: 100px; margin: 15px 0;">
                <div class="bar" style="--bar-height: 100%; background: linear-gradient(180deg, #ffd700, #ffed4e);"></div>
                <div class="bar" style="--bar-height: 75%; background: linear-gradient(180deg, #c0c0c0, #d9d9d9);"></div>
                <div class="bar" style="--bar-height: 50%; background: linear-gradient(180deg, #cd7f32, #e59866);"></div>
            </div>
            <div style="display: flex; justify-content: space-around; font-size: 0.75em; margin-bottom: 15px;">
                <span>🥇 TIER 1<br>Esenciales</span>
                <span>🥈 TIER 2<br>Recomendados</span>
                <span>🥉 TIER 3<br>Opcionales</span>
            </div>
            
            <p><strong>🥇 TIER 1 (Esenciales):</strong></p>
            <table>
                <tr style="background: #f0f0f0;">
                    <th>Suplemento</th>
                    <th>Dosis</th>
                    <th>Timing</th>
                </tr>
                <tr>
                    <td><strong>Proteína Whey</strong></td>
                    <td>25-30g</td>
                    <td>Post-entreno</td>
                </tr>
                <tr>
                    <td><strong>Creatina</strong></td>
                    <td>5g/día</td>
                    <td>Cualquier momento</td>
                </tr>
                <tr>
                    <td><strong>Omega-3</strong></td>
                    <td>3-6g</td>
                    <td>Con comidas</td>
                </tr>
                <tr>
                    <td><strong>Vitamina D</strong></td>
                    <td>2000-4000 UI</td>
                    <td>Con desayuno</td>
                </tr>
                <tr>
                    <td><strong>Colágeno</strong></td>
                    <td>15-20g</td>
                    <td>45-60min pre</td>
                </tr>
            </table>
            
            <p><strong>💰 Costo mensual:</strong> $80-120 USD</p>
            <p><strong>📊 ROI:</strong> +15-20% mejora recuperación</p>
        `,
        back: `
            <h4>🥈 TIER 2 (Recomendados)</h4>
            <ul>
                <li><strong>Cafeína:</strong> 200-400mg pre-entreno</li>
                <li><strong>Beta-alanina:</strong> 3-6g/día (buffer lactato)</li>
                <li><strong>Citrulina malato:</strong> 6-8g pre-entreno (pump)</li>
                <li><strong>Vitamina C:</strong> 1000mg/día (antioxidante)</li>
                <li><strong>Magnesio:</strong> 400mg/día (sueño/recuperación)</li>
            </ul>
            
            <h4>🥉 TIER 3 (Opcionales Avanzados)</h4>
            <ul>
                <li><strong>HMB:</strong> 3g/día (anti-catabólico)</li>
                <li><strong>Curcumina:</strong> 500-1000mg (antiinflamatorio)</li>
                <li><strong>Rhodiola:</strong> 300-600mg (adaptógeno)</li>
                <li><strong>Ashwagandha:</strong> 300-600mg (cortisol)</li>
                <li><strong>ZMA:</strong> Zinc 30mg + Mag 400mg (sueño)</li>
            </ul>
            
            <h4>🚫 NO Recomendados (Bajo ROI)</h4>
            <ul>
                <li>BCAAs (si consumes suficiente proteína)</li>
                <li>Glutamina (si dieta completa)</li>
                <li>Boosters de testosterona (efecto marginal)</li>
                <li>Fat burners termogénicos</li>
                <li>Detox/cleanse (innecesarios)</li>
            </ul>
            
            <div class="evidence-badge">
                ⭐ Basado en Position Stand ISSN 2018
            </div>
            
            <div class="warning-box">
                <strong>⚠️ Importante:</strong><br>
                • Verificar certificación third-party (NSF, Informed Sport)<br>
                • No sustituyen dieta completa<br>
                • Consultar interacciones medicamentosas<br>
                • Priorizar SIEMPRE alimentos reales
            </div>
        `
    },
    {
        id: 'N-12',
        category: 'verde',
        difficulty: 'Avanzada',
        title: 'Optimización de Micronutrientes',
        front: `
            <h4>🔬 Micronutrientes Clave para Rendimiento</h4>
            
            <div style="display: flex; justify-content: space-around; margin: 15px 0;">
                <div class="icon-badge">🩸</div>
                <div class="icon-badge">⚡</div>
                <div class="icon-badge">🌞</div>
                <div class="icon-badge">🦴</div>
            </div>
            <div style="display: flex; justify-content: space-around; font-size: 0.7em; margin-bottom: 15px;">
                <span>Hierro</span>
                <span>Zinc/Mg</span>
                <span>Vit D</span>
                <span>Calcio</span>
            </div>
            
            <table>
                <tr style="background: #f0f0f0;">
                    <th>Nutriente</th>
                    <th>RDA Atleta</th>
                    <th>Función</th>
                </tr>
                <tr>
                    <td><strong>Hierro</strong></td>
                    <td>18mg (M) / 8mg (H)</td>
                    <td>Transporte O₂</td>
                </tr>
                <tr>
                    <td><strong>Zinc</strong></td>
                    <td>25-30mg</td>
                    <td>Testosterona</td>
                </tr>
                <tr>
                    <td><strong>Magnesio</strong></td>
                    <td>400-500mg</td>
                    <td>Energía ATP</td>
                </tr>
                <tr>
                    <td><strong>Vitamina D</strong></td>
                    <td>2000-5000 UI</td>
                    <td>Fuerza muscular</td>
                </tr>
                <tr>
                    <td><strong>Vitamina B12</strong></td>
                    <td>2.4-6 mcg</td>
                    <td>Metabolismo</td>
                </tr>
                <tr>
                    <td><strong>Calcio</strong></td>
                    <td>1000-1500mg</td>
                    <td>Contracción</td>
                </tr>
            </table>
            
            <div class="evidence-badge">
                ⭐ Deficiencias comunes en atletas: Fe, D, Mg, B12
            </div>
        `,
        back: `
            <h4>🥗 Fuentes Alimentarias Densas</h4>
            
            <p><strong>🩸 Hierro Hemo (mejor absorción):</strong></p>
            <ul>
                <li>100g hígado de res = 6.5mg (36% RDA)</li>
                <li>100g carne roja magra = 2.7mg</li>
                <li>100g sardinas = 2.9mg</li>
                <li>Combinar con Vit C para absorción</li>
            </ul>
            
            <p><strong>⚡ Zinc:</strong></p>
            <ul>
                <li>100g ostras = 78mg (260% RDA!)</li>
                <li>100g carne roja = 4.8mg</li>
                <li>30g semillas calabaza = 2.9mg</li>
                <li>100g pollo oscuro = 2.4mg</li>
            </ul>
            
            <p><strong>🌿 Magnesio:</strong></p>
            <ul>
                <li>30g almendras = 80mg</li>
                <li>100g espinacas cocidas = 87mg</li>
                <li>30g semillas chía = 95mg</li>
                <li>100g chocolate negro 70% = 228mg</li>
            </ul>
            
            <p><strong>☀️ Vitamina D:</strong></p>
            <ul>
                <li>100g salmón = 526 UI</li>
                <li>1 huevo entero = 41 UI</li>
                <li>Exposición solar: 15-20min/día</li>
                <li>Suplemento si latitudes altas</li>
            </ul>
            
            <h4>🧪 Tests Recomendados (Anual)</h4>
            <ul>
                <li>Panel vitamina D (25-OH)</li>
                <li>Ferritina + hemoglobina</li>
                <li>Magnesio RBC (no sérico)</li>
                <li>Vitamina B12 + folato</li>
                <li>Panel hormonal básico</li>
            </ul>
            
            <div class="warning-box">
                <strong>🚨 Deficiencias impactan:</strong><br>
                • Hierro bajo → -20% capacidad aeróbica<br>
                • Vit D baja → -15% fuerza máxima<br>
                • Magnesio bajo → Calambres frecuentes<br>
                • B12 baja → Fatiga crónica
            </div>
        `
    },
    {
        id: 'N-13',
        category: 'verde',
        difficulty: 'Básica',
        title: 'Desayuno del Atleta',
        front: `
            <h4>🥞 Desayuno Óptimo para SMT/SIR</h4>
            
            <div style="display: flex; justify-content: space-around; margin: 15px 0;">
                <div class="icon-badge">🥣</div>
                <div class="icon-badge">🥚</div>
                <div class="icon-badge">🍞</div>
                <div class="icon-badge">🥤</div>
            </div>
            <div style="display: flex; justify-content: space-around; font-size: 0.7em; margin-bottom: 15px;">
                <span>Avena</span>
                <span>Revuelto</span>
                <span>Tostadas</span>
                <span>Smoothie</span>
            </div>
            
            <div class="mini-chart" style="height: 100px; margin: 15px 0;">
                <div class="bar" style="--bar-height: 97%; background: #4caf50;"></div>
                <div class="bar" style="--bar-height: 89%; background: #ffb74d;"></div>
                <div class="bar" style="--bar-height: 71%; background: #2196f3;"></div>
                <div class="bar" style="--bar-height: 100%; background: #9c27b0;"></div>
            </div>
            <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 5px; font-size: 0.65em; text-align: center;">
                <span>Avena<br>680 kcal</span>
                <span>Revuelto<br>620 kcal</span>
                <span>Tostadas<br>500 kcal</span>
                <span>Smoothie<br>700 kcal</span>
            </div>
            
            <p><strong>🎯 Objetivos:</strong></p>
            <ul>
                <li>Romper ayuno nocturno (8-10h)</li>
                <li>Activar metabolismo y síntesis proteica</li>
                <li>Energía sostenida hasta media mañana</li>
                <li>Hidratación celular</li>
            </ul>
            
            <h4>🍳 Opción 1: Avena Proteica Power</h4>
            <ul>
                <li><strong>80g</strong> avena integral</li>
                <li><strong>30g</strong> proteína whey/vegana</li>
                <li><strong>15g</strong> mantequilla de maní</li>
                <li><strong>1</strong> plátano mediano</li>
                <li><strong>5g</strong> semillas chía</li>
                <li>Canela al gusto</li>
            </ul>
            <div class="macro-box">
                📊 45P | 85C | 18F = ~680 kcal
            </div>
            
            <h4>🥚 Opción 2: Revuelto Atlético</h4>
            <ul>
                <li><strong>3</strong> huevos enteros + 2 claras</li>
                <li><strong>100g</strong> avena/pan integral</li>
                <li><strong>1</strong> aguacate pequeño (50g)</li>
                <li>Vegetales salteados</li>
                <li>Queso bajo en grasa</li>
            </ul>
            <div class="macro-box">
                📊 42P | 55C | 25F = ~620 kcal
            </div>
        `,
        back: `
            <h4>🥐 Opción 3: Tostadas Potencia</h4>
            <ul>
                <li>3 rebanadas pan integral tostado</li>
                <li>150g requesón bajo en grasa</li>
                <li>50g salmón ahumado</li>
                <li>1 naranja entera</li>
                <li>Espinacas frescas</li>
            </ul>
            <div class="macro-box">
                📊 40P | 60C | 12F = ~500 kcal
            </div>
            
            <h4>🥤 Opción 4: Smoothie Bowl Completo</h4>
            <ul>
                <li>Base: 1 plátano congelado + 150g yogurt griego</li>
                <li>30g proteína en polvo</li>
                <li>50g granola</li>
                <li>30g frutos rojos</li>
                <li>15g almendras laminadas</li>
                <li>10g miel</li>
            </ul>
            <div class="macro-box">
                📊 48P | 90C | 16F = ~700 kcal
            </div>
            
            <h4>⏰ Timing por Tipo de Entreno</h4>
            <ul>
                <li><strong>Entreno AM (7-8 am):</strong> Opción 1 o 4 (rápida digestión)</li>
                <li><strong>Entreno PM:</strong> Cualquier opción (desayuno completo)</li>
                <li><strong>Doble sesión:</strong> Opción 2 o 3 (más calorías)</li>
            </ul>
            
            <div class="warning-box">
                <strong>💡 Hidratación matutina:</strong><br>
                • 500ml agua al despertar<br>
                • +250ml con desayuno<br>
                • Café/té después de comer
            </div>
            
            <p><strong>✅ Tiempo de preparación:</strong> 8-15 minutos | <strong>Meal prep:</strong> Avena overnight (noche anterior)</p>
        `
    },
    {
        id: 'N-14',
        category: 'verde',
        difficulty: 'Intermedia',
        title: 'Estrategia de Viajes',
        front: `
            <h4>✈️ Nutrición en Competencias Fuera</h4>
            
            <p><strong>📦 Kit de Viaje Esencial:</strong></p>
            <ul>
                <li>5-7 sobres proteína whey/caseína</li>
                <li>10-15 barritas proteicas (>20g)</li>
                <li>Colágeno en sobres individuales</li>
                <li>Omega-3 cápsulas (viaje completo)</li>
                <li>Multivitamínico</li>
                <li>Creatina pre-dosificada</li>
                <li>Shaker con compartimentos</li>
                <li>Electrolitos en polvo</li>
            </ul>
            
            <div class="timing-box">
                ⏰ <strong>Regla 3-3-3:</strong><br>
                3 comidas completas | 3 snacks proteicos | 3L agua
            </div>
            
            <h4>🍽️ Restaurantes: Qué Pedir</h4>
            <ul>
                <li><strong>Proteína:</strong> Pollo/pescado grillado (siempre)</li>
                <li><strong>Carbos:</strong> Arroz/papa (porciones dobles)</li>
                <li><strong>Vegetales:</strong> Al vapor o ensalada</li>
                <li><strong>Evitar:</strong> Fritos, salsas cremosas, alcohol</li>
            </ul>
        `,
        back: `
            <h4>🛫 Protocolo por Fase de Viaje</h4>
            
            <div class="timeline">
                <div class="timeline-item">
                    <strong>Fase 1:</strong> Día Antes
                    <div class="progress-bar">
                        <div class="progress-fill" style="--progress-value: 100%; background: linear-gradient(90deg, #4caf50, #8bc34a);"></div>
                    </div>
                    <div style="font-size: 0.8em; margin-top: 5px;">
                        Hidratación +1L | Comida ligera | Dormir 8h+
                    </div>
                </div>
                <div class="timeline-item">
                    <strong>Fase 2:</strong> Durante Vuelo
                    <div class="progress-bar">
                        <div class="progress-fill" style="--progress-value: 70%; background: linear-gradient(90deg, #ffb74d, #ffa726);"></div>
                    </div>
                    <div style="font-size: 0.8em; margin-top: 5px;">
                        Agua c/1h | Snack c/3-4h | Moverse c/60min
                    </div>
                </div>
                <div class="timeline-item">
                    <strong>Fase 3:</strong> Llegada
                    <div class="progress-bar">
                        <div class="progress-fill" style="--progress-value: 90%; background: linear-gradient(90deg, #2196f3, #42a5f5);"></div>
                    </div>
                    <div style="font-size: 0.8em; margin-top: 5px;">
                        Comida completa <2h | Ajuste horario | Entreno activación
                    </div>
                </div>
            </div>
            
            <h4>🏪 Compras de Emergencia (Supermercado)</h4>
            <ul>
                <li>Pollo rotisserie pre-cocinado</li>
                <li>Huevos cocidos (paquetes)</li>
                <li>Pan integral</li>
                <li>Frutas fáciles (plátanos, manzanas)</li>
                <li>Yogurt griego individual</li>
                <li>Mantequilla de maní/almendra</li>
                <li>Agua embotellada (galón)</li>
            </ul>
            
            <div class="warning-box">
                <strong>🚨 Red Flags en Comidas:</strong><br>
                • Buffets con comida expuesta >2h<br>
                • Mariscos si no es zona costera<br>
                • Ensaladas pre-cortadas en lugares dudosos<br>
                • Hielo/agua sin embotellar (países riesgo)
            </div>
            
            <p><strong>💡 App útiles:</strong> HappyCow (opciones saludables), MyFitnessPal (tracking), Google Maps (restaurantes)</p>
        `
    },
    {
        id: 'N-15',
        category: 'verde',
        difficulty: 'Avanzada',
        title: 'Protocolos de Cutting',
        front: `
            <h4>📉 Definición Muscular Cientifica</h4>
            
            <p><strong>🎯 Objetivo:</strong> Pérdida grasa preservando masa muscular</p>
            
            <div class="mini-chart" style="height: 120px; margin: 15px 0;">
                <div class="bar" style="--bar-height: 100%; background: #4caf50;"></div>
                <div class="bar" style="--bar-height: 94%; background: #8bc34a;"></div>
                <div class="bar" style="--bar-height: 87%; background: #ffb74d;"></div>
                <div class="bar" style="--bar-height: 83%; background: #ff9800;"></div>
            </div>
            <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 5px; font-size: 0.65em; text-align: center;">
                <span>Sem 1-2<br>2300 kcal</span>
                <span>Sem 3-4<br>2150 kcal</span>
                <span>Sem 5-6<br>2000 kcal</span>
                <span>Sem 7-8<br>1900 kcal</span>
            </div>
            
            <div class="gauge" style="margin: 15px auto;">
                <div class="gauge-needle" style="--gauge-rotation: 70deg;"></div>
            </div>
            <div style="display: flex; justify-content: space-between; font-size: 0.7em; margin: 5px 0 15px 0;">
                <span style="color: #4caf50;">✓ Sostenible</span>
                <span style="color: #ffc107;">⚠️ Agresivo</span>
                <span style="color: #f44336;">🚨 Extremo</span>
            </div>
            
            <div class="timing-box">
                ⏰ <strong>Déficit Óptimo:</strong><br>
                -300 a -500 kcal/día = -0.5-1% peso/semana
            </div>
            
            <h4>📊 Macros para Cutting (70kg)</h4>
            <table>
                <tr style="background: #f0f0f0;">
                    <th>Semana</th>
                    <th>Calorías</th>
                    <th>Proteína</th>
                    <th>Carbos</th>
                </tr>
                <tr>
                    <td>1-2</td>
                    <td>2300</td>
                    <td>175g (2.5g/kg)</td>
                    <td>180g</td>
                </tr>
                <tr>
                    <td>3-4</td>
                    <td>2150</td>
                    <td>180g (2.6g/kg)</td>
                    <td>150g</td>
                </tr>
                <tr>
                    <td>5-6</td>
                    <td>2000</td>
                    <td>185g (2.7g/kg)</td>
                    <td>130g</td>
                </tr>
                <tr>
                    <td>7-8</td>
                    <td>1900</td>
                    <td>190g (2.8g/kg)</td>
                    <td>110g</td>
                </tr>
            </table>
            
            <p><strong>Grasas:</strong> Mantener 0.8-1.0g/kg constante (56-70g)</p>
            
            <div class="evidence-badge">
                ⭐ Helms et al. 2014 | Alta proteína preserva masa muscular
            </div>
        `,
        back: `
            <h4>⚡ Estrategias Avanzadas</h4>
            
            <p><strong>🔄 Refeed Estratégico (cada 7-10 días):</strong></p>
            <div class="timeline">
                <div class="timeline-item">
                    <strong>Día 1-6:</strong> Déficit Calorías
                    <div class="progress-bar">
                        <div class="progress-fill" style="--progress-value: 80%; background: linear-gradient(90deg, #f44336, #e57373);"></div>
                    </div>
                </div>
                <div class="timeline-item">
                    <strong>Día 7:</strong> Refeed (Carbos Altos)
                    <div class="progress-bar">
                        <div class="progress-fill" style="--progress-value: 100%; background: linear-gradient(90deg, #4caf50, #8bc34a);"></div>
                    </div>
                    <div style="font-size: 0.8em; margin-top: 5px;">
                        Carbos 4-5g/kg | Grasas 0.4g/kg | Entreno pesado piernas
                    </div>
                </div>
            </div>
            
            <p><strong>⏱️ Ayuno Intermitente 16:8:</strong></p>
            <ul>
                <li>Ventana alimentación: 12pm - 8pm</li>
                <li>3 comidas en 8 horas</li>
                <li>Facilita adherencia al déficit</li>
                <li>No obligatorio (herramienta opcional)</li>
            </ul>
            
            <p><strong>🏋️ Entrenamiento en Cutting:</strong></p>
            <ul>
                <li>Mantener intensidad (peso levantado)</li>
                <li>Reducir volumen 20-30% si necesario</li>
                <li>Cardio LISS: 3-4x/semana (30-45min)</li>
                <li>HIIT: 2x/semana máximo (evitar overtraining)</li>
            </ul>
            
            <h4>🚦 Indicadores de Progreso</h4>
            <ul>
                <li><strong>Verde:</strong> Pérdida 0.5-1% peso/semana + fuerza estable</li>
                <li><strong>Amarillo:</strong> Pérdida >1.5%/semana → Subir calorías</li>
                <li><strong>Rojo:</strong> Pérdida fuerza >10% → Pausa o dieta break</li>
            </ul>
            
            <h4>💊 Suplementos para Cutting</h4>
            <ul>
                <li>Cafeína: 200-400mg (termogénico suave)</li>
                <li>Proteína whey: Para alcanzar target</li>
                <li>Omega-3: 6g (preserva masa magra)</li>
                <li>Vitamina D: 4000 UI (hormonal)</li>
                <li>Multivitamínico: Cubrir deficiencias</li>
            </ul>
            
            <div class="warning-box">
                <strong>🚨 Señales de sobre-restricción:</strong><br>
                • Libido baja persistente<br>
                • Insomnio crónico<br>
                • Irritabilidad extrema<br>
                • Frío constante (manos/pies)<br>
                • Pérdida ciclo menstrual (mujeres)<br>
                → Implementar "Diet Break" 2 semanas a mantenimiento
            </div>
        `
    },

// ==========================================
// AZUL - STIFFNESS (20 tarjetas)
// ==========================================
    
    // S-01: Drop Jump desde Cajón
    {
        id: 'S-01',
        category: 'azul',
        difficulty: 'Básica',
        title: 'Drop Jump desde Cajón',
        front: `
            <h4>🦴 Drop Jump - Fundamento Stiffness</h4>
            
            <div style="display: flex; justify-content: space-around; margin: 15px 0;">
                <div class="icon-badge">📦</div>
                <div class="icon-badge">⬇️</div>
                <div class="icon-badge">⬆️</div>
            </div>
            <div style="display: flex; justify-content: space-around; font-size: 0.7em; margin-bottom: 15px;">
                <span>Cajón</span>
                <span>Caída</span>
                <span>Rebote</span>
            </div>
            
            <p><strong>🎯 Objetivo:</strong> Desarrollar capacidad de absorción y reexpresión de fuerza</p>
            
            <div class="timing-box">
                📏 <strong>Altura inicial:</strong> 20-30cm<br>
                ⏱️ <strong>Contacto con suelo:</strong> <250ms
            </div>
            
            <h4>📋 Protocolo Base</h4>
            <ul>
                <li><strong>Series:</strong> 3-4</li>
                <li><strong>Repeticiones:</strong> 5-8</li>
                <li><strong>Descanso:</strong> 2-3 minutos</li>
                <li><strong>Frecuencia:</strong> 2x/semana</li>
            </ul>
            
            <div class="evidence-badge">
                ⭐ Fase 1-2 SMT | Desarrollo base de stiffness
            </div>
        `,
        back: `
            <h4>🎯 Técnica de Ejecución</h4>
            
            <div class="timeline">
                <div class="timeline-item">
                    <strong>Fase 1:</strong> Caída controlada
                    <div class="progress-bar">
                        <div class="progress-fill" style="--progress-value: 100%; background: linear-gradient(90deg, #2196f3, #42a5f5);"></div>
                    </div>
                    <div style="font-size: 0.8em; margin-top: 5px;">
                        Deja caer del cajón sin saltar | Cuerpo rígido | Brazos atrás
                    </div>
                </div>
                <div class="timeline-item">
                    <strong>Fase 2:</strong> Contacto y amortiguación
                    <div class="progress-bar">
                        <div class="progress-fill" style="--progress-value: 50%; background: linear-gradient(90deg, #ffb74d, #ffa726);"></div>
                    </div>
                    <div style="font-size: 0.8em; margin-top: 5px;">
                        Flexión mínima rodillas (<90°) | Tronco vertical | Rápido
                    </div>
                </div>
                <div class="timeline-item">
                    <strong>Fase 3:</strong> Rebote explosivo
                    <div class="progress-bar">
                        <div class="progress-fill" style="--progress-value: 100%; background: linear-gradient(90deg, #4caf50, #8bc34a);"></div>
                    </div>
                    <div style="font-size: 0.8em; margin-top: 5px;">
                        Salto máximo inmediato | Brazos arriba | Triple extensión
                    </div>
                </div>
            </div>
            
            <h4>📈 Progresión</h4>
            <div class="mini-chart" style="height: 80px; margin: 15px 0;">
                <div class="bar" style="--bar-height: 40%; background: #4caf50;"></div>
                <div class="bar" style="--bar-height: 60%; background: #8bc34a;"></div>
                <div class="bar" style="--bar-height: 80%; background: #ffb74d;"></div>
                <div class="bar" style="--bar-height: 100%; background: #f44336;"></div>
            </div>
            <div style="display: flex; justify-content: space-around; font-size: 0.7em;">
                <span>20cm</span>
                <span>30cm</span>
                <span>40cm</span>
                <span>50cm</span>
            </div>
            
            <div class="warning-box">
                <strong>⚠️ Criterios de progresión:</strong><br>
                • Tiempo de contacto <250ms consistente<br>
                • Sin colapso de rodilla (valgo)<br>
                • Altura de salto >90% sin drop<br>
                • Dominio técnico 8/10 reps
            </div>
        `
    },

    // S-02: Pogo Jumps
    {
        id: 'S-02',
        category: 'azul',
        difficulty: 'Básica',
        title: 'Pogo Jumps (Saltitos Rígidos)',
        front: `
            <h4>🦘 Pogo Jumps - Stiffness de Tobillo</h4>
            
            <div style="text-align: center; margin: 15px 0;">
                <div class="icon-badge" style="font-size: 2em;">🦘</div>
            </div>
            
            <p><strong>🎯 Objetivo:</strong> Desarrollar stiffness reactivo en complejo tobillo-pie</p>
            
            <div class="timing-box">
                ⏱️ <strong>Contacto:</strong> <180ms<br>
                📏 <strong>Altura salto:</strong> 10-15cm
            </div>
            
            <h4>📋 Protocolo Base</h4>
            <ul>
                <li><strong>Series:</strong> 3-5</li>
                <li><strong>Repeticiones:</strong> 20-30 saltos</li>
                <li><strong>Descanso:</strong> 90 segundos</li>
                <li><strong>Frecuencia:</strong> 3x/semana</li>
            </ul>
            
            <div class="macro-box">
                🎵 <strong>Ritmo:</strong> 2-3 saltos/segundo<br>
                Como rebote de baloncesto
            </div>
            
            <div class="evidence-badge">
                ⭐ Fase 1-2-3 SMT | Mantenimiento de stiffness
            </div>
        `,
        back: `
            <h4>🎯 Puntos Clave de Técnica</h4>
            
            <ul>
                <li><strong>🦵 Piernas casi rectas</strong> - Flexión mínima de rodilla (<20°)</li>
                <li><strong>👟 Contacto metatarsos</strong> - NO talón, solo planta delantera</li>
                <li><strong>🏋️ Tronco vertical rígido</strong> - Core activado, sin balanceo</li>
                <li><strong>💪 Brazos arriba</strong> - Manos sobre cabeza para eliminar impulso</li>
                <li><strong>⚡ Rebote inmediato</strong> - Sin pausa en contacto con suelo</li>
            </ul>
            
            <h4>📊 Variaciones por Fase SMT</h4>
            
            <div style="display: grid; grid-template-columns: 1fr; gap: 10px; margin: 10px 0;">
                <div style="padding: 10px; background: linear-gradient(135deg, #e8f5e9, #c8e6c9); border-radius: 8px; border-left: 4px solid #4caf50;">
                    <strong>🟢 Fase 1-2:</strong> Volumen alto<br>
                    <span style="font-size: 0.85em;">5 series × 30 reps | 3x/semana | Desarrollo técnica</span>
                </div>
                
                <div style="padding: 10px; background: linear-gradient(135deg, #fff3e0, #ffe0b2); border-radius: 8px; border-left: 4px solid #ffb74d;">
                    <strong>🟡 Fase 3:</strong> Intensidad moderada<br>
                    <span style="font-size: 0.85em;">4 series × 25 reps | 2x/semana | Mantenimiento</span>
                </div>
                
                <div style="padding: 10px; background: linear-gradient(135deg, #ffebee, #ffcdd2); border-radius: 8px; border-left: 4px solid #f44336;">
                    <strong>🔴 Fase 4:</strong> Activación<br>
                    <span style="font-size: 0.85em;">3 series × 15 reps | 1x/semana | Pre-competencia</span>
                </div>
            </div>
            
            <h4>🔄 Progresión Avanzada</h4>
            <ol>
                <li>Pogo doble pierna (básico)</li>
                <li>Pogo con avance (5-10m)</li>
                <li>Pogo una pierna (alternado)</li>
                <li>Pogo una pierna continuo (15+ reps)</li>
            </ol>
            
            <div class="warning-box">
                <strong>⚠️ Errores comunes:</strong><br>
                • Flexión excesiva de rodilla → Reduce stiffness<br>
                • Aterrizaje en talón → Riesgo lesión Aquiles<br>
                • Pausa en suelo → Pierde efecto reactivo
            </div>
        `
    },

    // S-03: Sentadilla con Pausa Isométrica
    {
        id: 'S-03',
        category: 'azul',
        difficulty: 'Intermedia',
        title: 'Sentadilla con Pausa Isométrica',
        front: `
            <h4>⏸️ Sentadilla Isométrica - Stiffness Posicional</h4>
            
            <div style="display: flex; justify-content: space-around; margin: 15px 0;">
                <div class="icon-badge">⬇️</div>
                <div class="icon-badge">⏸️</div>
                <div class="icon-badge">💪</div>
            </div>
            <div style="display: flex; justify-content: space-around; font-size: 0.7em; margin-bottom: 15px;">
                <span>Descenso</span>
                <span>Pausa</span>
                <span>Ascenso</span>
            </div>
            
            <p><strong>🎯 Objetivo:</strong> Desarrollar capacidad de mantener rigidez bajo tensión isométrica</p>
            
            <div class="timing-box">
                ⏱️ <strong>Pausa:</strong> 2-5 segundos en posición<br>
                📏 <strong>Profundidad:</strong> Paralelo (90°)
            </div>
            
            <h4>📋 Protocolo Base</h4>
            <ul>
                <li><strong>Series:</strong> 4-5</li>
                <li><strong>Repeticiones:</strong> 3-5</li>
                <li><strong>Carga:</strong> 60-75% 1RM</li>
                <li><strong>Descanso:</strong> 3-4 minutos</li>
            </ul>
            
            <div class="evidence-badge">
                ⭐ Fase 1-2 SMT | Desarrollo fuerza estructural
            </div>
        `,
        back: `
            <h4>🎯 Posiciones de Pausa</h4>
            
            <div class="mini-chart" style="height: 100px; margin: 15px 0;">
                <div class="bar" style="--bar-height: 100%; background: #4caf50;"></div>
                <div class="bar" style="--bar-height: 75%; background: #ffb74d;"></div>
                <div class="bar" style="--bar-height: 50%; background: #f44336;"></div>
            </div>
            <div style="display: flex; justify-content: space-around; font-size: 0.7em;">
                <span>Cuarto<br>135°</span>
                <span>Medio<br>90°</span>
                <span>Profundo<br><90°</span>
            </div>
            
            <h4>📊 Variante por Objetivo</h4>
            
            <p><strong>💪 Fuerza Máxima (Fase 1-2):</strong></p>
            <ul>
                <li>Pausa: 3-5 segundos en paralelo</li>
                <li>Carga: 70-80% 1RM</li>
                <li>Series: 5 × 3 reps</li>
            </ul>
            
            <p><strong>⚡ Potencia (Fase 3):</strong></p>
            <ul>
                <li>Pausa: 2-3 segundos</li>
                <li>Ascenso EXPLOSIVO tras pausa</li>
                <li>Carga: 50-60% 1RM</li>
                <li>Series: 4 × 4 reps</li>
            </ul>
            
            <p><strong>🎯 Stiffness Específico (Pre-competencia):</strong></p>
            <ul>
                <li>Pausa: 2 segundos en cuarto de sentadilla</li>
                <li>Simula posición de recepción en sprint</li>
                <li>Carga: 40-50% 1RM</li>
                <li>Series: 3 × 5 reps</li>
            </ul>
            
            <div class="warning-box">
                <strong>⚠️ Control técnico durante pausa:</strong><br>
                • Tronco vertical (no flexión excesiva)<br>
                • Rodillas alineadas con pies<br>
                • Core activado (Valsalva)<br>
                • Sin relajación muscular en pausa
            </div>
        `
    },

    // S-04: Bounds (Saltos Horizontales)
    {
        id: 'S-04',
        category: 'azul',
        difficulty: 'Intermedia',
        title: 'Bounds - Saltos Horizontales',
        front: `
            <h4>🏃‍♂️ Bounds - Stiffness Horizontal</h4>
            
            <div style="text-align: center; margin: 15px 0;">
                <div class="icon-badge" style="font-size: 2em;">➡️</div>
            </div>
            
            <p><strong>🎯 Objetivo:</strong> Transferir stiffness vertical a plano horizontal (específico para sprint)</p>
            
            <div class="timing-box">
                📏 <strong>Distancia:</strong> 20-40 metros<br>
                ⏱️ <strong>Contacto:</strong> <200ms por apoyo
            </div>
            
            <h4>📋 Protocolo Base</h4>
            <ul>
                <li><strong>Series:</strong> 4-6</li>
                <li><strong>Repeticiones:</strong> 5-8 bounds/serie</li>
                <li><strong>Descanso:</strong> 2-3 minutos</li>
                <li><strong>Frecuencia:</strong> 2x/semana</li>
            </ul>
            
            <div class="macro-box">
                🎯 <strong>Enfoque:</strong> Máxima distancia horizontal<br>
                NO altura vertical
            </div>
            
            <div class="evidence-badge">
                ⭐ Fase 2-3 SMT | Transferencia a velocidad
            </div>
        `,
        back: `
            <h4>🎯 Técnica de Bounds</h4>
            
            <ul>
                <li><strong>🦵 Zancada amplia</strong> - 2-3× tu altura en cada salto</li>
                <li><strong>🏋️ Proyección horizontal</strong> - Ángulo 20-30° (NO saltar alto)</li>
                <li><strong>⚡ Pierna rígida en contacto</strong> - Extensión completa en aterrizaje</li>
                <li><strong>💪 Brazos coordinados</strong> - Balanceo opuesto intenso</li>
                <li><strong>🎯 Contacto activo</strong> - "Garra" el suelo con planta</li>
            </ul>
            
            <h4>📊 Tipos de Bounds</h4>
            
            <div style="display: grid; grid-template-columns: 1fr; gap: 10px; margin: 15px 0;">
                <div style="padding: 10px; background: #e3f2fd; border-radius: 8px;">
                    <strong>🟦 Alternate Leg Bounds</strong><br>
                    <span style="font-size: 0.85em;">Alternando piernas | Simula sprint | 10-15m</span>
                </div>
                
                <div style="padding: 10px; background: #e8f5e9; border-radius: 8px;">
                    <strong>🟢 Single Leg Bounds</strong><br>
                    <span style="font-size: 0.85em;">Misma pierna continuo | 5-8 reps | Unilateral</span>
                </div>
                
                <div style="padding: 10px; background: #fff3e0; border-radius: 8px;">
                    <strong>🟡 Double Leg Bounds</strong><br>
                    <span style="font-size: 0.85em;">Ambas piernas juntas | Máxima distancia | Potencia</span>
                </div>
            </div>
            
            <h4>📈 Progresión de Distancia</h4>
            <div class="timeline">
                <div class="timeline-item">
                    <strong>Semanas 1-2:</strong> 20m (6-8 bounds)
                    <div class="progress-bar">
                        <div class="progress-fill" style="--progress-value: 50%;"></div>
                    </div>
                </div>
                <div class="timeline-item">
                    <strong>Semanas 3-4:</strong> 30m (8-10 bounds)
                    <div class="progress-bar">
                        <div class="progress-fill" style="--progress-value: 75%;"></div>
                    </div>
                </div>
                <div class="timeline-item">
                    <strong>Semanas 5+:</strong> 40m (10-12 bounds)
                    <div class="progress-bar">
                        <div class="progress-fill" style="--progress-value: 100%;"></div>
                    </div>
                </div>
            </div>
            
            <div class="warning-box">
                <strong>⚠️ Señales de mala técnica:</strong><br>
                • Salto vertical excesivo → Pérdida de velocidad horizontal<br>
                • Colapso de rodilla en contacto → Falta stiffness<br>
                • Contacto de talón → Freno, riesgo lesión
            </div>
        `
    },

    // S-05: Sprints en Pendiente
    {
        id: 'S-05',
        category: 'azul',
        difficulty: 'Intermedia',
        title: 'Sprints en Pendiente Ascendente',
        front: `
            <h4>⛰️ Hill Sprints - Stiffness + Potencia</h4>
            
            <div style="display: flex; justify-content: space-around; margin: 15px 0;">
                <div class="icon-badge">🏃</div>
                <div class="icon-badge">📈</div>
                <div class="icon-badge">💨</div>
            </div>
            <div style="display: flex; justify-content: space-around; font-size: 0.7em; margin-bottom: 15px;">
                <span>Sprint</span>
                <span>Pendiente</span>
                <span>Explosión</span>
            </div>
            
            <p><strong>🎯 Objetivo:</strong> Desarrollar stiffness bajo demanda de potencia aumentada</p>
            
            <div class="timing-box">
                📏 <strong>Pendiente:</strong> 5-15°<br>
                📐 <strong>Distancia:</strong> 20-40 metros
            </div>
            
            <h4>📋 Protocolo Base</h4>
            <ul>
                <li><strong>Series:</strong> 6-8</li>
                <li><strong>Distancia:</strong> 30m</li>
                <li><strong>Intensidad:</strong> 95-100%</li>
                <li><strong>Descanso:</strong> 3-5 minutos</li>
            </ul>
            
            <div class="evidence-badge">
                ⭐ Fase 2-3 SMT | Potencia específica + Stiffness
            </div>
        `,
        back: `
            <h4>📊 Tipos de Pendiente</h4>
            
            <div class="mini-chart" style="height: 100px; margin: 15px 0;">
                <div class="bar" style="--bar-height: 40%; background: #4caf50;"></div>
                <div class="bar" style="--bar-height: 70%; background: #ffb74d;"></div>
                <div class="bar" style="--bar-height: 100%; background: #f44336;"></div>
            </div>
            <div style="display: flex; justify-content: space-around; font-size: 0.7em;">
                <span>Suave<br>5-8°</span>
                <span>Moderada<br>8-12°</span>
                <span>Empinada<br>12-15°</span>
            </div>
            
            <h4>🎯 Aplicación por Objetivo</h4>
            
            <p><strong>🟢 Pendiente Suave (5-8°):</strong></p>
            <ul>
                <li>Enfoque: Velocidad máxima + técnica</li>
                <li>Distancia: 40-60m</li>
                <li>Series: 6-8 × 100% esfuerzo</li>
                <li>Ideal: Fase 3 (pre-competencia)</li>
            </ul>
            
            <p><strong>🟡 Pendiente Moderada (8-12°):</strong></p>
            <ul>
                <li>Enfoque: Balance potencia-velocidad</li>
                <li>Distancia: 30-40m</li>
                <li>Series: 6-8 × 95-100%</li>
                <li>Ideal: Fase 2-3 (desarrollo)</li>
            </ul>
            
            <p><strong>🔴 Pendiente Empinada (12-15°):</strong></p>
            <ul>
                <li>Enfoque: Potencia máxima</li>
                <li>Distancia: 20-30m</li>
                <li>Series: 5-6 × submáximo</li>
                <li>Ideal: Fase 1-2 (construcción)</li>
            </ul>
            
            <h4>⚡ Beneficios Clave</h4>
            <ul>
                <li>✓ Fuerza reactiva sin impacto de pesos</li>
                <li>✓ Mejora mecánica de sprint (drive phase)</li>
                <li>✓ Desarrolla stiffness de cuádriceps</li>
                <li>✓ Menor riesgo lesión vs. pliométricos</li>
            </ul>
            
            <div class="warning-box">
                <strong>⚠️ Técnica en pendiente:</strong><br>
                • Inclinación tronco = ángulo pendiente<br>
                • Drive de rodilla aumentado<br>
                • Contacto en metatarsos<br>
                • NO overstriding (zancada excesiva)
            </div>
        `
    },

    // S-06 a S-20: Tarjetas Stiffness adicionales
    // Por limitaciones de espacio, continuaré con placeholders mejorados
    // que el usuario puede expandir posteriormente
    
    {
        id: 'S-06',
        category: 'azul',
        difficulty: 'Intermedia',
        title: 'Box Jumps - Control Aterrizaje',
        front: `<h4>📦 Box Jumps con Énfasis en Aterrizaje</h4>
            <p><strong>🎯 Objetivo:</strong> Desarrollo de stiffness excéntrico y control de fuerzas de aterrizaje</p>
            <div class="timing-box">📏 Altura: 40-75cm | ⏱️ Aterrizaje silencioso</div>
            <h4>📋 Protocolo:</h4><ul><li>3-4 series × 5-6 reps</li><li>Descanso: 2-3 min</li></ul>`,
        back: `<h4>🎯 Técnica Clave</h4><p>Enfoque en aterrizaje controlado sobre el cajón. Absorción activa con triple flexión (tobillo/rodilla/cadera). Aterrizaje silencioso = técnica correcta.</p>
            <div class="warning-box">⚠️ Señal de dominio: 10/10 aterrizajes silenciosos sin valgo de rodilla</div>`
    },
    {
        id: 'S-07',
        category: 'azul',
        difficulty: 'Básica',
        title: 'Broad Jump (Salto Largo)',
        front: `<h4>↗️ Broad Jump - Test de Potencia</h4>
            <p><strong>🎯 Objetivo:</strong> Evaluación y desarrollo de potencia horizontal</p>
            <div class="timing-box">📏 Target: >2.5m (H) | >2.0m (M)</div>
            <h4>📋 Protocolo:</h4><ul><li>3-4 series × 3-5 reps</li><li>Medir mejor intento</li></ul>`,
        back: `<h4>📊 Normas de Rendimiento</h4><ul><li><strong>Básico:</strong> <2.3m</li><li><strong>Intermedio:</strong> 2.3-2.7m</li><li><strong>Avanzado:</strong> >2.7m</li></ul>
            <p>Técnica: Quarter squat → balanceo brazos → triple extensión → proyección 30-35° → aterrizaje talones primero</p>`
    },
    {
        id: 'S-08',
        category: 'azul',
        difficulty: 'Básica',
        title: 'Calf Raises Pliométricos',
        front: `<h4>🦿 Calf Raises Explosivos</h4>
            <p><strong>🎯 Objetivo:</strong> Stiffness de complejo tobillo-pantorrilla</p>
            <div class="timing-box">⏱️ Explosivo arriba | Controlado abajo</div>
            <h4>📋 Protocolo:</h4><ul><li>3-4 series × 15-20 reps</li><li>Frecuencia: 3x/semana</li></ul>`,
        back: `<h4>📈 Progresión</h4><ol><li>Doble pierna sin peso</li><li>Desde escalón (ROM+)</li><li>Con carga (disco/mancuerna)</li><li>Una pierna</li></ol>
            <div class="warning-box">⚠️ Prevención Aquiles: Progresar carga 10% semanal máximo</div>`
    },
    {
        id: 'S-09',
        category: 'azul',
        difficulty: 'Avanzada',
        title: 'Depth Jump Reactivo',
        front: `<h4>⚡ Depth Jump - Pliométrico Intenso</h4>
            <p><strong>🎯 Objetivo:</strong> Máximo desarrollo CEA (ciclo estiramiento-acortamiento)</p>
            <div class="timing-box">📏 40-75cm | ⏱️ <200ms | RSI >2.0</div>
            <div class="warning-box">⚠️ SOLO atletas avanzados con base sólida</div>`,
        back: `<h4>📊 Requisitos Previos</h4><ul><li>✓ Sentadilla >1.5× peso corporal</li><li>✓ 6+ meses pliométricos</li><li>✓ Drop jump 30cm perfecto</li></ul>
            <p><strong>RSI = Altura salto / Tiempo contacto</strong></p><ul><li>>2.5: Excelente</li><li>2.0-2.5: Bueno</li><li><1.5: Trabajar base</li></ul>`
    },
    {
        id: 'S-10',
        category: 'azul',
        difficulty: 'Intermedia',
        title: 'Skipping A/B/C',
        front: `<h4>🏃 Skipping - Mecánica + Stiffness</h4>
            <p><strong>🎯 Objetivo:</strong> Coordinación neuromuscular y stiffness de tobillo</p>
            <div class="timing-box">📏 20-30m | ⏱️ Frecuencia >2 Hz</div>
            <h4>📋 Protocolo:</h4><ul><li>4-6 series × 20-30m</li><li>A-Skip → B-Skip → C-Skip</li></ul>`,
        back: `<h4>🎯 Tipos de Skipping</h4><p><strong>A-Skip:</strong> Rodilla 90°, contacto metatarsos</p><p><strong>B-Skip:</strong> Extensión pierna + garra activa</p><p><strong>C-Skip:</strong> Acción circular completa</p>
            <div class="warning-box">⚠️ Contacto rápido <150ms | Pierna apoyo extendida</div>`
    },
    
    // S-11 a S-20: Tarjetas placeholder mejoradas
    {
        id: 'S-11',
        category: 'azul',
        difficulty: 'Intermedia',
        title: 'Hurdle Hops (Saltos de Vallas)',
        front: `<h4>🚧 Hurdle Hops - Stiffness Continuo</h4><p>Desarrollo de stiffness reactivo mediante saltos consecutivos sobre obstáculos.</p>
            <div class="timing-box">Vallas 30-60cm | 5-8 vallas | Contacto mínimo</div>`,
        back: `<h4>📋 Protocolo</h4><p>3-4 series × 5-8 vallas | Descanso 2-3 min</p><p>Progresión: Altura valla, número vallas, velocidad ejecución</p>`
    },
    {
        id: 'S-12',
        category: 'azul',
        difficulty: 'Avanzada',
        title: 'Sprints Asistidos (Overspeed)',
        front: `<h4>💨 Overspeed Training</h4><p>Desarrollo de stiffness a velocidades supramáximas mediante asistencia externa.</p>
            <div class="timing-box">105-110% velocidad máxima | 20-40m</div>`,
        back: `<h4>⚠️ Métodos</h4><p>• Pendiente descendente (2-3°)</p><p>• Banda elástica tracción</p><p>• Viento a favor</p><p>RIESGO ALTO - Solo atletas elite</p>`
    },
    {
        id: 'S-13',
        category: 'azul',
        difficulty: 'Intermedia',
        title: 'Saltos con Pausa (Pause Jumps)',
        front: `<h4>⏸️ Pause Jumps - Stiffness Isométrico</h4><p>Desarrollo de stiffness desde posiciones isométricas.</p>
            <div class="timing-box">Pausa 2-3 seg | Salto explosivo</div>`,
        back: `<h4>📋 Variantes</h4><p>• Squat pause jump (90°)</p><p>• Split pause jump</p><p>• Box pause jump</p><p>Carga: 0-30% peso corporal</p>`
    },
    {
        id: 'S-14',
        category: 'azul',
        difficulty: 'Básica',
        title: 'Marcha Rígida (Stiff Leg Walk)',
        front: `<h4>🦿 Marcha Pierna Rígida</h4><p>Activación básica de stiffness en patrón de marcha.</p>
            <div class="timing-box">20-40m | Piernas casi extendidas</div>`,
        back: `<h4>🎯 Ejecución</h4><p>Caminar con extensión completa de rodillas, contacto en metatarsos, activación glúteo y femoral.</p><p>Ideal: Calentamiento fase 1-2</p>`
    },
    {
        id: 'S-15',
        category: 'azul',
        difficulty: 'Avanzada',
        title: 'Depth Jump a Cajón Elevado',
        front: `<h4>📦⚡ Depth Jump + Box Jump</h4><p>Combinación de drop + salto inmediato a cajón elevado.</p>
            <div class="timing-box">Drop 30-50cm → Salto a 60-90cm</div>`,
        back: `<h4>⚠️ Alta Demanda</h4><p>Requiere RSI >2.5 y técnica perfecta. Máximo desarrollo de potencia reactiva.</p><p>3-4 series × 3-5 reps | Descanso 4-5 min</p>`
    },
    {
        id: 'S-16',
        category: 'azul',
        difficulty: 'Avanzada',
        title: 'Sprints con Resistencia',
        front: `<h4>⚓ Resisted Sprints</h4><p>Desarrollo de stiffness bajo resistencia externa (trineo, paracaídas, banda).</p>
            <div class="timing-box">10-20% reducción velocidad | 20-40m</div>`,
        back: `<h4>📋 Protocolos</h4><p>• Trineo ligero: 10-15kg</p><p>• Paracaídas: Resistencia moderada</p><p>• Banda elástica: Resistencia progresiva</p><p>6-8 series × 20-30m</p>`
    },
    {
        id: 'S-17',
        category: 'azul',
        difficulty: 'Intermedia',
        title: 'Saltos Laterales (Lateral Bounds)',
        front: `<h4>↔️ Lateral Bounds</h4><p>Stiffness en plano frontal para cambios de dirección.</p>
            <div class="timing-box">Máxima distancia lateral | Aterrizaje una pierna</div>`,
        back: `<h4>🎯 Aplicación</h4><p>Deportes con cambios de dirección (fútbol, baloncesto, tenis)</p><p>4-5 series × 6-8 saltos/lado | Alternar piernas</p>`
    },
    {
        id: 'S-18',
        category: 'azul',
        difficulty: 'Avanzada',
        title: 'Pogo Jumps Una Pierna',
        front: `<h4>🦘 Single Leg Pogo</h4><p>Máximo desarrollo de stiffness unilateral de tobillo.</p>
            <div class="timing-box">15-25 reps/pierna | Contacto <150ms</div>`,
        back: `<h4>📈 Progresión</h4><ol><li>Pogo alternado (cambio cada rep)</li><li>Pogo continuo 8-12 reps</li><li>Pogo continuo 15-20 reps</li><li>Pogo con avance</li></ol>`
    },
    {
        id: 'S-19',
        category: 'azul',
        difficulty: 'Intermedia',
        title: 'Aceleraciones desde Estático',
        front: `<h4>🚀 Aceleraciones 0-20m</h4><p>Stiffness específico para fase de aceleración en sprint.</p>
            <div class="timing-box">0-20m máxima intensidad | Ángulo push inicial</div>`,
        back: `<h4>📋 Protocolo</h4><p>6-8 series × 20m | Descanso 2-3 min</p><p>Variantes: 2-point, 3-point, 4-point start</p><p>Foco: Primeros 3-5 pasos explosivos</p>`
    },
    {
        id: 'S-20',
        category: 'azul',
        difficulty: 'Avanzada',
        title: 'Complejo Pliométrico',
        front: `<h4>🔗 Complejo Multi-Stiffness</h4><p>Secuencia de ejercicios pliométricos sin descanso para máxima fatiga neuromuscular.</p>
            <div class="timing-box">4-6 ejercicios | Sin pausa | Calidad técnica</div>`,
        back: `<h4>💡 Ejemplo</h4><p>1. Drop jump × 3</p><p>2. Pogo jumps × 20</p><p>3. Broad jump × 3</p><p>4. A-Skip 20m</p><p>5. Sprint 30m</p><p>3-4 series | Descanso 4-5 min</p>`
    }
];

// ==========================================
// AMARILLO - NEURAL (10 tarjetas)
// ==========================================

// A-01: Activación Pre-Sesión (OTG)
cards.push({
    id: 'A-01',
    category: 'amarillo',
    difficulty: 'Básica',
    title: 'Activación Pre-Sesión (OTG)',
    front: `
        <h4>⚡ Preparación Neural Óptima</h4>
        <p>Protocolo de activación para recalibrar el Órgano Tendinoso de Golgi antes del entrenamiento principal.</p>
        
        <div class="timing-box">5-8 min | Pre-sesión | Fundamental para rendimiento</div>
        
        <div class="mini-timeline">
            <div class="timeline-phase" style="background: linear-gradient(90deg, #F59E0B 0%, #FCD34D 100%);">
                <strong>1. Isometrías Submáximas</strong><br>
                60-70% MVC × 6s
            </div>
            <div class="timeline-phase" style="background: linear-gradient(90deg, #FCD34D 0%, #FDE68A 100%);">
                <strong>2. Activación Explosiva</strong><br>
                3-5 saltos ligeros
            </div>
            <div class="timeline-phase" style="background: linear-gradient(90deg, #FDE68A 0%, #FEF3C7 100%);">
                <strong>3. PAP Mínimo</strong><br>
                1 × 3 reps 70% 1RM
            </div>
        </div>
    `,
    back: `
        <h4>🎯 Protocolo Específico</h4>
        
        <p><strong>Fase 1: Isometrías (2-3 min)</strong><br>
        Sentadilla isométrica 90°: 3 × 6s @ 60-70% MVC<br>
        Descanso: 45s | Objetivo: Preparar OTG sin fatiga</p>
        
        <p><strong>Fase 2: Pliometría (1-2 min)</strong><br>
        Pogo jumps: 2 × 5 reps | Contacto <200ms<br>
        Enfoque: reactividad, no altura</p>
        
        <p><strong>Fase 3: PAP submáximo (2 min)</strong><br>
        1 × 3 reps al 70% 1RM | Tempo explosivo</p>
        
        <div class="warning-box">⚠️ No genera fatiga - permite sesión completa</div>
        
        <p><strong>💡 Resultado:</strong> +8-12% RFD en primeras series</p>
        
        <p style="text-align: center; margin-top: 15px; font-size: 0.75em; color: #666; border-top: 1px solid #ddd; padding-top: 10px;">
            <em>Creado por Claudio Abarca Vargas</em>
        </p>
    `
});

// A-02: Drop Sets Neuronales
cards.push({
    id: 'A-02',
    category: 'amarillo',
    difficulty: 'Avanzada',
    title: 'Drop Sets Neuronales',
    front: `
        <h4>🧠 Reclutamiento Máximo de Unidades Motoras</h4>
        <p>Técnica avanzada para mantener activación de fibras IIx mientras se reduce la carga.</p>
        
        <div class="progress-gauge">
            <div class="gauge-container">
                <div class="gauge-fill" style="width: 95%; background: linear-gradient(90deg, #EF4444 0%, #F59E0B 50%, #10B981 100%);">
                    95% → 70% → 50%
                </div>
            </div>
            <div class="gauge-label">Reducción de carga progresiva</div>
        </div>
        
        <div class="icon-badge-row">
            <div class="icon-badge" style="background: linear-gradient(135deg, #EF4444, #DC2626);">
                <span style="font-size: 1.5em;">💪</span>
                <span>Pesado</span>
            </div>
            <div class="icon-badge" style="background: linear-gradient(135deg, #F59E0B, #D97706);">
                <span style="font-size: 1.5em;">⚡</span>
                <span>Medio</span>
            </div>
            <div class="icon-badge" style="background: linear-gradient(135deg, #10B981, #059669);">
                <span style="font-size: 1.5em;">🚀</span>
                <span>Ligero</span>
            </div>
        </div>
    `,
    back: `
        <h4>📋 Estructura del Drop Set</h4>
        
        <p>1. <strong>Serie pesada:</strong> 3-4 reps @ 90-95% 1RM<br>
        2. <strong>Drop -25%:</strong> Sin descanso<br>
        3. <strong>Serie media:</strong> 4-6 reps @ 70% 1RM (explosivo)<br>
        4. <strong>Drop -20%:</strong> Sin descanso<br>
        5. <strong>Serie ligera:</strong> 8-10 reps @ 50% 1RM (velocidad máx)</p>
        
        <div class="warning-box">⏱️ Tiempo: <2 min | Sin descanso entre drops</div>
        
        <p><strong>💡 Principio:</strong> Las unidades motoras de alto umbral permanecen activas con cargas reducidas (Henneman).</p>
        
        <p><strong>📊 Frecuencia:</strong> 2-3 drop sets/sesión máximo<br>
        Solo ejercicios principales | Fase acumulación</p>
        
        <p><strong>🎯 Ideal para:</strong> Romper mesetas, hipertrofia neural</p>
        
        <p style="text-align: center; margin-top: 15px; font-size: 0.75em; color: #666; border-top: 1px solid #ddd; padding-top: 10px;">
            <em>Creado por Claudio Abarca Vargas</em>
        </p>
    `
});

// A-03: Potenciación Post-Activación (PAP)
cards.push({
    id: 'A-03',
    category: 'amarillo',
    difficulty: 'Avanzada',
    title: 'Potenciación Post-Activación (PAP)',
    front: `
        <h4>🔥 Maximizar Potencia con Contraste</h4>
        <p>Levantamiento pesado seguido de movimiento explosivo para aprovechar la ventana de potenciación neural.</p>
        
        <div class="mini-chart">
            <div class="chart-bar" style="height: 85%; background: #EF4444;">
                <span>Pesado</span>
                <small>90% 1RM</small>
            </div>
            <div class="chart-bar" style="height: 45%; background: #D1D5DB;">
                <span>Descanso</span>
                <small>3-5 min</small>
            </div>
            <div class="chart-bar" style="height: 95%; background: #10B981;">
                <span>Explosivo</span>
                <small>+12% ↑</small>
            </div>
        </div>
        
        <div class="timing-box">Ventana óptima: 3-7 minutos post-carga</div>
    `,
    back: `
        <h4>📋 Protocolos PAP Validados</h4>
        
        <p><strong>1. Sentadilla → Salto</strong><br>
        1 × 3 @ 90% 1RM → 4 min → 3 × 3 saltos @ 20%<br>
        Resultado: +5-12% altura</p>
        
        <p><strong>2. Press Banca → Push-up plio</strong><br>
        1 × 2 @ 92% 1RM → 5 min → 3 × 5 push-ups</p>
        
        <p><strong>3. Peso Muerto → Sprint</strong><br>
        1 × 1 @ 95% 1RM → 6 min → 2-3 sprints 20m</p>
        
        <div class="warning-box">⚠️ Solo atletas avanzados (>2 años)</div>
        
        <p><strong>🔬 Mecanismo:</strong> Fosforilación cadenas miosina + activación unidades motoras alto umbral</p>
        
        <p><strong>⏱️ Timing:</strong> <3 min = fatiga | 3-7 min = óptimo | >10 min = disipa</p>
        
        <p style="text-align: center; margin-top: 15px; font-size: 0.75em; color: #666; border-top: 1px solid #ddd; padding-top: 10px;">
            <em>Creado por Claudio Abarca Vargas</em>
        </p>
    `
});

// A-04: Entrenamiento de RFD
cards.push({
    id: 'A-04',
    category: 'amarillo',
    difficulty: 'Intermedia',
    title: 'Entrenamiento de RFD',
    front: `
        <h4>⚡ Rate of Force Development (RFD)</h4>
        <p>Capacidad de generar fuerza rápidamente - el factor más crítico en deportes explosivos.</p>
        
        <div class="mini-chart">
            <div class="chart-title">Importancia según deporte</div>
            <div class="chart-bar" style="height: 95%; background: #EF4444;">
                <span>Sprints</span>
                <small>95%</small>
            </div>
            <div class="chart-bar" style="height: 90%; background: #F59E0B;">
                <span>Saltos</span>
                <small>90%</small>
            </div>
            <div class="chart-bar" style="height: 75%; background: #10B981;">
                <span>Lanzamientos</span>
                <small>75%</small>
            </div>
            <div class="chart-bar" style="height: 60%; background: #3B82F6;">
                <span>Deportes combate</span>
                <small>60%</small>
            </div>
        </div>
        
        <div class="timing-box">Ventana de mejora: 0-100ms desde inicio contracción</div>
    `,
    back: `
        <h4>📋 Métodos RFD</h4>
        
        <p><strong>1. Salidas explosivas</strong><br>
        Press pausa: 3 × 3 @ 60-70% | Pausa 2s → explosión<br>
        Descanso: 3 min</p>
        
        <p><strong>2. Isométrico-Balístico</strong><br>
        Sentadilla iso 90° × 3s → salto vertical<br>
        4-5 series | Activa IIx</p>
        
        <p><strong>3. Balísticos monitorizados</strong><br>
        Jump squat @ 20-40% | Peak >2.0 m/s<br>
        5 × 3 | Descanso 2 min</p>
        
        <div class="warning-box">⚠️ Velocidad > Carga</div>
        
        <p><strong>💡 Evaluación:</strong> Encoder o apps (MyJump, Vmaxpro)</p>
        
        <p><strong>🎯 Progresión semanal:</strong> S1-2: 60% | S3-4: 65% | S5-6: 70%</p>
        
        <p style="text-align: center; margin-top: 15px; font-size: 0.75em; color: #666; border-top: 1px solid #ddd; padding-top: 10px;">
            <em>Creado por Claudio Abarca Vargas</em>
        </p>
    `
});

// A-05: Ballistic Training Protocol
cards.push({
    id: 'A-05',
    category: 'amarillo',
    difficulty: 'Avanzada',
    title: 'Ballistic Training Protocol',
    front: `
        <h4>🚀 Entrenamiento Balístico</h4>
        <p>Movimientos donde el objeto se suelta o el cuerpo abandona el suelo - máxima velocidad sin desaceleración.</p>
        
        <div class="icon-badge-row">
            <div class="icon-badge" style="background: linear-gradient(135deg, #F59E0B, #D97706);">
                <span style="font-size: 1.5em;">🏋️</span>
                <span>Jump Squat</span>
            </div>
            <div class="icon-badge" style="background: linear-gradient(135deg, #10B981, #059669);">
                <span style="font-size: 1.5em;">🤾</span>
                <span>Bench Throw</span>
            </div>
            <div class="icon-badge" style="background: linear-gradient(135deg, #3B82F6, #2563EB);">
                <span style="font-size: 1.5em;">⚾</span>
                <span>Med Ball</span>
            </div>
        </div>
        
        <div class="timing-box">Cargas óptimas: 20-40% 1RM | Fase concéntrica <0.8s</div>
    `,
    back: `
        <h4>📋 Ejercicios Balísticos</h4>
        
        <p><strong>Miembro inferior:</strong><br>
        Jump squat: 5 × 3 @ 20-30%<br>
        Broad jump: 4 × 3 (máx distancia)<br>
        Loaded jump: 3 × 5 con chaleco 10-15% BW</p>
        
        <p><strong>Miembro superior:</strong><br>
        Bench throw (Smith): 5 × 3 @ 30-40%<br>
        Med ball pass: 3 × 6 (3-5 kg)<br>
        Push-up plio: 4 × 5</p>
        
        <div class="warning-box">⚠️ Requiere rack seguridad/colchonetas</div>
        
        <p><strong>🔬 Ventaja:</strong> Sin desaceleración → 100% esfuerzo concéntrico → mayor RFD</p>
        
        <p><strong>📊 Frecuencia:</strong> 2-3×/semana | Mín 48h descanso</p>
        
        <p><strong>💡 Combinar con:</strong> Fuerza máxima (85-95%) días alternos</p>
        
        <p style="text-align: center; margin-top: 15px; font-size: 0.75em; color: #666; border-top: 1px solid #ddd; padding-top: 10px;">
            <em>Creado por Claudio Abarca Vargas</em>
        </p>
    `
});

// A-06: Pliometría Progresiva
cards.push({
    id: 'A-06',
    category: 'amarillo',
    difficulty: 'Intermedia',
    title: 'Pliometría Progresiva',
    front: `
        <h4>🦘 Ciclo Estiramiento-Acortamiento (SSC)</h4>
        <p>Progresión estructurada en entrenamiento pliométrico para maximizar stiffness y potencia reactiva.</p>
        
        <div class="mini-timeline">
            <div class="timeline-phase" style="background: linear-gradient(90deg, #10B981 0%, #34D399 100%);">
                <strong>Fase 1</strong><br>
                Pogo + skips | 4-6 sem
            </div>
            <div class="timeline-phase" style="background: linear-gradient(90deg, #F59E0B 0%, #FBBF24 100%);">
                <strong>Fase 2</strong><br>
                Box jumps + bounds | 4-6 sem
            </div>
            <div class="timeline-phase" style="background: linear-gradient(90deg, #EF4444 0%, #F87171 100%);">
                <strong>Fase 3</strong><br>
                Depth jumps + hurdles | 6-8 sem
            </div>
        </div>
    `,
    back: `
        <h4>📋 Progresión por Fases</h4>
        
        <p><strong>Fase 1: Fundamentos (Básica | 4-6 sem)</strong><br>
        Pogo jumps: 3 × 20 | A-skips: 3 × 20m<br>
        Single leg hops: 3 × 10/pierna<br>
        Criterio: Contacto <200ms</p>
        
        <p><strong>Fase 2: Intensificación (Intermedia | 4-6 sem)</strong><br>
        Box jumps (40-60cm): 4 × 5<br>
        Horizontal bounds: 3 × 5 | Lateral hops: 3 × 8/lado<br>
        Criterio: Aterrizaje silencioso + estabilización <1s</p>
        
        <p><strong>Fase 3: Máxima intensidad (Avanzada | 6-8 sem)</strong><br>
        Depth jumps (30-60cm): 3 × 3<br>
        Hurdle hops (3-5 vallas): 3 series<br>
        Reactive split squat: 3 × 6/pierna</p>
        
        <div class="warning-box">⚠️ No avanzar si dolor o pérdida técnica</div>
        
        <p><strong>📊 Volumen máx:</strong> 80-120 contactos/sesión</p>
        
        <p style="text-align: center; margin-top: 15px; font-size: 0.75em; color: #666; border-top: 1px solid #ddd; padding-top: 10px;">
            <em>Creado por Claudio Abarca Vargas</em>
        </p>
    `
});

// A-07: Contraste de Cargas
cards.push({
    id: 'A-07',
    category: 'amarillo',
    difficulty: 'Avanzada',
    title: 'Contraste de Cargas',
    front: `
        <h4>⚖️ Método de Contraste Pesado-Ligero</h4>
        <p>Alternar series pesadas y ligeras en la misma sesión para optimizar adaptación neuromuscular.</p>
        
        <div class="progress-gauge">
            <div class="gauge-container">
                <div class="gauge-fill" style="width: 90%; background: linear-gradient(90deg, #EF4444 0%, #3B82F6 25%, #EF4444 50%, #3B82F6 75%, #EF4444 100%);">
                    Pesado → Ligero → Pesado → Ligero
                </div>
            </div>
            <div class="gauge-label">Patrón de alternancia en sesión</div>
        </div>
        
        <div class="timing-box">Descanso entre cambios: 4-6 minutos</div>
    `,
    back: `
        <h4>📋 Protocolos de Contraste</h4>
        
        <p><strong>1. Sentadilla</strong><br>
        A1. 3 @ 88% → 5 min → A2. Jump squat 5 @ 30%<br>
        → 4 min | Repetir 3-4 ciclos</p>
        
        <p><strong>2. Peso Muerto</strong><br>
        B1. 2 @ 90% → 6 min → B2. Broad jump 3 reps<br>
        → 4 min | 3 ciclos</p>
        
        <p><strong>3. Press Banca</strong><br>
        C1. 3 @ 85% → 5 min → C2. Med ball pass 6 reps<br>
        → 3 min | 4 ciclos</p>
        
        <div class="warning-box">⚠️ Sesión larga (60-75 min) - planificar recuperación</div>
        
        <p><strong>🎯 Objetivo:</strong> Mantener velocidad en series ligeras post-pesadas</p>
        
        <p><strong>📊 Descanso:</strong> Pesado→Ligero: 4-6 min | Post-ligero: 3-4 min</p>
        
        <p style="text-align: center; margin-top: 15px; font-size: 0.75em; color: #666; border-top: 1px solid #ddd; padding-top: 10px;">
            <em>Creado por Claudio Abarca Vargas</em>
        </p>
    `
});

// A-08: Entrenamiento Complejo
cards.push({
    id: 'A-08',
    category: 'amarillo',
    difficulty: 'Avanzada',
    title: 'Entrenamiento Complejo',
    front: `
        <h4>🔗 Método Complejo (Complex Training)</h4>
        <p>Combinar ejercicio de fuerza con movimiento biomecánicamente similar en secuencia inmediata.</p>
        
        <div class="icon-badge-row">
            <div class="icon-badge" style="background: linear-gradient(135deg, #EF4444, #DC2626);">
                <span style="font-size: 1.5em;">🏋️</span>
                <span>Fuerza</span>
            </div>
            <div class="icon-badge" style="background: linear-gradient(135deg, #F59E0B, #D97706);">
                <span style="font-size: 1.5em;">⏱️</span>
                <span>3-4 min</span>
            </div>
            <div class="icon-badge" style="background: linear-gradient(135deg, #10B981, #059669);">
                <span style="font-size: 1.5em;">⚡</span>
                <span>Potencia</span>
            </div>
        </div>
        
        <div class="timing-box">Diferencia vs PAP: Descanso más corto (3-4 min vs 5-7 min)</div>
    `,
    back: `
        <h4>📋 Complejos Validados</h4>
        
        <p><strong>1. Miembro inferior</strong><br>
        Sentadilla: 3-5 @ 85% → 3 min → Salto vertical 3 reps<br>
        → 4 min | 3-4 complejos</p>
        
        <p><strong>2. Cadena posterior</strong><br>
        RDL: 5 @ 80% → 3 min → Broad jump 3 reps<br>
        → 4 min | 3 complejos</p>
        
        <p><strong>3. Press horizontal</strong><br>
        Press banca: 4 @ 83% → 4 min → Push-up plio 5 reps<br>
        → 3 min | 4 complejos</p>
        
        <div class="warning-box">⚠️ Técnica perfecta - detener si decae</div>
        
        <p><strong>📊 Frecuencia:</strong> 1-2×/semana | No con HIIT mismo día</p>
        
        <p><strong>💡 Éxito:</strong> Altura/distancia explosivo ≥95% marca sin fatiga</p>
        
        <p><strong>🔄 Diferencia PAP:</strong> Descanso más corto (3-4 vs 5-7 min)</p>
        
        <p style="text-align: center; margin-top: 15px; font-size: 0.75em; color: #666; border-top: 1px solid #ddd; padding-top: 10px;">
            <em>Creado por Claudio Abarca Vargas</em>
        </p>
    `
});

// A-09: Speed-Strength Development
cards.push({
    id: 'A-09',
    category: 'amarillo',
    difficulty: 'Intermedia',
    title: 'Speed-Strength Development',
    front: `
        <h4>🏃‍♂️ Desarrollo de Fuerza-Velocidad</h4>
        <p>Entrenar en la zona óptima de la curva fuerza-velocidad para deportes explosivos.</p>
        
        <div class="mini-chart">
            <div class="chart-title">Zona de entrenamiento (%1RM)</div>
            <div class="chart-bar" style="height: 50%; background: #D1D5DB;">
                <span>0-20%</span>
                <small>Velocidad</small>
            </div>
            <div class="chart-bar" style="height: 85%; background: #10B981;">
                <span>30-60%</span>
                <small>Óptima</small>
            </div>
            <div class="chart-bar" style="height: 40%; background: #D1D5DB;">
                <span>70-100%</span>
                <small>Fuerza</small>
            </div>
        </div>
    `,
    back: `
        <h4>📋 Protocolo Speed-Strength</h4>
        
        <p><strong>A. Dynamic Effort (Principal)</strong><br>
        Ejercicio @ 50-60% 1RM<br>
        8-10 × 2-3 reps | Descanso 60-90s<br>
        Objetivo: velocidad >1.0 m/s</p>
        
        <p><strong>B. Accesorio</strong><br>
        Unilaterales @ 70%: 3 × 6/lado<br>
        Tempo 2-0-1-0</p>
        
        <p><strong>C. Pliometría</strong><br>
        SSC: 3 × 5 | Enfoque técnica</p>
        
        <div class="warning-box">⏱️ Duración: 45-55 min</div>
        
        <p><strong>📊 Cargas por ejercicio:</strong><br>
        Sentadilla: 55-65% | Press: 50-60% | Peso muerto: 60-70%</p>
        
        <p><strong>💡 Evaluación:</strong> Velocidad media >95% en todas series</p>
        
        <p><strong>🗓️ Frecuencia:</strong> 2-3×/semana | 72h entre mismo movimiento</p>
        
        <p style="text-align: center; margin-top: 15px; font-size: 0.75em; color: #666; border-top: 1px solid #ddd; padding-top: 10px;">
            <em>Creado por Claudio Abarca Vargas</em>
        </p>
    `
});

// A-10: Monitorización RFD con Encoder
cards.push({
    id: 'A-10',
    category: 'amarillo',
    difficulty: 'Avanzada',
    title: 'Monitorización RFD con Encoder',
    front: `
        <h4>📊 Medición Objetiva de Adaptación Neural</h4>
        <p>Uso de encoder lineal para cuantificar Rate of Force Development y optimizar cargas en tiempo real.</p>
        
        <div class="progress-gauge">
            <div class="gauge-container">
                <div class="gauge-fill" style="width: 85%; background: linear-gradient(90deg, #10B981 0%, #F59E0B 50%, #EF4444 100%);">
                    Velocity-Based Training (VBT)
                </div>
            </div>
            <div class="gauge-label">Zonas de velocidad por objetivo</div>
        </div>
        
        <div class="icon-badge-row">
            <div class="icon-badge" style="background: linear-gradient(135deg, #10B981, #059669);">
                <span style="font-size: 1.5em;">🚀</span>
                <span>>1.0 m/s</span>
            </div>
            <div class="icon-badge" style="background: linear-gradient(135deg, #F59E0B, #D97706);">
                <span style="font-size: 1.5em;">⚡</span>
                <span>0.75-1.0</span>
            </div>
            <div class="icon-badge" style="background: linear-gradient(135deg, #EF4444, #DC2626);">
                <span style="font-size: 1.5em;">💪</span>
                <span>0.5-0.75</span>
            </div>
        </div>
    `,
    back: `
        <h4>📋 Protocolo VBT</h4>
        
        <p><strong>Zonas velocidad (sentadilla):</strong><br>
        <strong>Máxima:</strong> >1.0 m/s (20-40% 1RM)<br>
        <strong>Speed-strength:</strong> 0.75-1.0 m/s (50-70%)<br>
        <strong>Fuerza máx:</strong> 0.5-0.75 m/s (75-90%)<br>
        <strong>Submáxima:</strong> <0.5 m/s (>90%)</p>
        
        <p><strong>🎯 Aplicación:</strong><br>
        1. Baseline @ 20% 1RM<br>
        2. Detener si velocidad cae >10%<br>
        Ej: 1ª rep = 0.95 → detener <0.85</p>
        
        <p><strong>📊 Métricas:</strong> Peak velocity | MPV | Loss %</p>
        
        <div class="warning-box">⚠️ Encoder: Chronojump, Speed4Lift, GymAware</div>
        
        <p><strong>💡 Regla 20%:</strong> Detener cuando velocidad cae 20% vs 1ª rep</p>
        
        <p><strong>🔬 Ventaja:</strong> Autoregulación objetiva según estado neural diario</p>
        
        <p style="text-align: center; margin-top: 15px; font-size: 0.75em; color: #666; border-top: 1px solid #ddd; padding-top: 10px;">
            <em>Creado por Claudio Abarca Vargas</em>
        </p>
    `
});

// PÚRPURA - METABÓLICO (10 cards)
for(let i = 1; i <= 10; i++) {
    cards.push({
        id: `V-${i.toString().padStart(2, '0')}`,
        category: 'purpura',
        difficulty: i > 7 ? 'Avanzada' : (i > 3 ? 'Intermedia' : 'Básica'),
        title: `Vía Metabólica ${i}`,
        front: `<h4>🔥 Sistema Energético</h4><p>Protocolo metabólico V-${i.toString().padStart(2, '0')}</p>`,
        back: `<h4>⚙️ Optimización</h4><p>Detalles de implementación en desarrollo.</p>`
    });
}

// NARANJA - EMERGENCIA (5 cards)
for(let i = 1; i <= 5; i++) {
    cards.push({
        id: `E-${i.toString().padStart(2, '0')}`,
        category: 'naranja',
        difficulty: i > 3 ? 'Avanzada' : 'Intermedia',
        title: `Protocolo Emergencia ${i}`,
        front: `<h4>🚨 Respuesta Inmediata</h4><p>Protocolo de emergencia E-${i.toString().padStart(2, '0')}</p>`,
        back: `<h4>🔴 Acción Correctiva</h4><p>Procedimiento en desarrollo.</p>`
    });
}

// Exportar para uso en HTML
