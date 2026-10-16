# Release Notes

## v1.4.3
Neteja interna de la connexió bancària: cada grup fa servir només la seva aplicació d'Enable Banking.
## v1.4.2
Corregit: en tornar del banc l'app ja no es queda en blanc.
Una reconnexió bancària sense acabar ja no amaga la connexió.
## v1.4.1
Corregit: un intent de connexió bancària sense acabar ja no apareix per reconnectar.
El codi d'autorització del banc ja no es queda a la barra d'adreces.
## v1.4.0
Connexió bancària pròpia de cada grup: l'owner configura l'aplicació d'Enable Banking amb un assistent.
Multi banc: tria el teu banc en connectar.
Comptes accessibles del grup.
## v1.3.9
Corregit l'error de permisos en registrar-se.
Recuperar la contrasenya i botó per veure-la a l'inici de sessió.
Missatges d'error d'inici de sessió més clars.
Patrimoni: l'actiu ara és la suma real d'actius i guardioles.
Nou botó per generar categories de despesa per defecte, i ingressos per defecte genèrics sense duplicats.
La connexió bancària només està disponible per als grups habilitats.
## v1.3.8
Administració del grup al Perfil: llista de membres, sortir del grup, i per al propietari treure membres, traspassar la propietat i generar un codi d'invitació nou.
## v1.3.7
Seguretat: cada llar queda aïllada i només els seus membres en poden veure les dades.
El codi d'invitació del grup ara es mostra al Perfil, amb un botó per copiar-lo.
## v1.3.6
Vista Anual unificada amb toggle compacte Real/Projecció.
Diferencial Estructural destacat i Tresoreria secundària.
Nou bloc col·lapsable de moviments de guardioles i estalvi net.
PDF d'informe anual unificat estrictament en despesa real auditada.
Unificació d'ingressos sense categoria com a 'Altres (sense classificar)'.
Visualització de la versió de l'app al Splash, Dashboard i Perfil.
## v1.3.5
Millores a Tendencies i Historial de Cicles: agrupacio per IDs i noms actuals, grafic de flux llegible, taxa d'estalvi honesta, deteccio d'informes obsolets, pressupost historic efectiu, estalvi real aportat-rescatat-net, dies a zero segons el ledger i veredictes del Coach mes directes i neutrals.
## v1.3.4
Suport multiconnexio bancària: permet conservar simultàniament les sessions de CaixaBank de l'Eloi i del Jose, veure els quatre comptes dins del mateix grup i sincronitzar-ne un cada vegada.
Cada compte utilitza automàticament la sessió PSD2 corresponent, mantenint intactes la importació, la deduplicació, les regles de categorització i els traspassos.
S'afegeixen controls independents de caducitat, renovació i comprovació de comptes.
## v1.3.3
Millora del marge fins a fi de cicle: les despeses fixes pendents es calculen per import realment cobert, admeten pagaments parcials i es separen entre vencudes i per venir.
Els residus inferiors a max(1 euro, 1% del pressupost) es consideren coberts.
La pestanya Fixes mostra quant falta per pagar i la pantalla Detall incorpora percentatges de consum coherents amb el pressupost i l'estalvi net.
## v1.3.2
Millora de la categoria Estalvi Menusal a la pantalla Detall: les barres mostren l'estalvi net aportat contra el pressupost, incloent els rescats, sense alterar les despeses del cicle.
El detall diferencia correctament els moviments de guardiola exclosos del pressupost.
## v1.3.1
Millores al Detall: agrupacio dinamica dels moviments per comerc i concepte, amb percentatges, imports i acces als moviments individuals.
Recuperat l'acces als moviments des de les subcategories, corregida la capcalera duplicada de Nous Moviments i ajustada la configuracio Android de Play Integrity per al Centim Coach.
## v1.3.0
Nova gestió de traspassos interns amb importació, aparellament de potes, atomicitat i migració històrica controlada.
Liquiditat configurable de guardioles i ajustos de saldo auditables.
Flux de caixa, tancament de cicles i marge disponible fins a final de cicle millorats.
Panoràmica unificada amb el ledger, estalvi net, mitjanes i tractament històric dels arxivats.
Avisos de caducitat bancària i regles d’autocategorització.
Coach migrat a Firebase AI Logic amb App Check i una interfície renovada.
Millores generals de disseny, modals, navegació i proves de regressió.
## v1.2.23
Nou estat de fluxos de caixa amb saldo inicial arrossegat, mode degradat, desglossament dels comptes liquids i guardioles, avisos de quadrament i deteccio de moviments sense compte.
Accio controlada per corregir solapaments entre cicles.
Panoramica unificada amb el ledger: pressupost historic dels arxivats preservat, estalvi net, mesos sense moviments en gris i columnes de mitjana i acumulat.
Persistencia correcta de savingsGoalId.
Millora de Ja he cobrat: permet triar la data de cobrament, tanca el cicle vell el dia anterior, inicia el nou el dia de la nomina i reutilitza el mateix dialeg de revisio i segellat del pot.
## v1.2.22
Nou estat de fluxos de caixa amb saldo inicial arrossegat, desglossament dels comptes liquids i avisos de quadrament. Accio controlada per corregir solapaments entre cicles. Panoramica unificada amb el ledger: pressupost historic dels arxivats preservat, estalvi net, mesos sense moviments en gris i columnes de mitjana i acumulat. Persistencia correcta de savingsGoalId per revertir edicions i eliminacions de moviments de guardiola.
## v1.2.21
Correccio de la pestanya Detall: les categories d'ingressos (nomina) mostraven 0 euros executats perque el calcul nomes comptava el cistell de despeses.
Ara cada categoria compta el seu tipus, mantenint l'exclusio de guardioles i els moviments de signe contrari.
## v1.2.20
Refactor del model comptable: calcul unificat d'ingressos i despeses compartit per dashboard, tendencies, informes i pressupost.
Correccio de la doble aplicacio de moviments de guardiola i de l'edicio que no ajustava el saldo.
Validacio de tipus asimetrica a la importacio i al formulari, que permet reemborsaments pero bloqueja moviments mal categoritzats.
Deduplicacio millorada entre comptes diferents i avis de possible duplicat en crear moviments a ma.
Nova pantalla d'incoherencies amb badge a la barra superior.
Ara es pot canviar la categoria pare d'una subcategoria conservant l'historic.
Correccio de perdua de decimals i del separador decimal amb coma als camps d'import.
## v1.2.19
Categoritzacio automatica que apren de variants del mateix comerc i reapren en recategoritzar.
Menys consultes a Firestore.
Neteja del mode de diagnostic.
## v1.2.18
Sincronitzacio bancaria (Enable Banking/CaixaBank): nou sheet per triar compte, data d'inici i compte desti abans d'importar.
Sincronitzacio incremental per compte, reutilitzant la pantalla de revisio de l'Excel.
Missatges clars quan el banc limita les consultes (PSD2) i menys crides a l'API.
Desplegament automatic de Cloud Functions i regles de Firestore.
## v1.2.17
Sincronització bancària amb CaixaBank via Enable Banking
## v1.2.16
Categories: Arxivar categories que ja no fem anar.
Functions: Sandbox de sincronització.
## v1.2.15
Inici: Bugfix quadre de text Coach.
## v1.2.14
Patrimoni: Bugfix retirada i ingrés guardiola.
Detall: Barra de progrés real.
## v1.2.13
Inici: Coach obert per a fer consultes generals.
Donut: Informació sense estalvi.
Guardioles: Aportaicó i retirada millorat
## v1.2.12
Heatmap: Incorporat una fila de total i filtre de 12 cicles per defecte.
Inici: Redistribució visual.
## v1.2.11
Usuari: Guia d'usuari.
Fix intern: Posar tot el text de l'aplicació als fitxers arb.
## v1.2.10
Dashboard Grafics millorats amb nomes despeses i ingressos.
Informació dels estalvis usats.
Detall: Heatmap complet de tots els cicles de facturació, organitzat per categories per veure on hi han les fugues.
IA Coach: Més empatic i assertius.
Perfil: Correcte visió de les release notes.
## v1.2.9
Informe de cicles: Millorat per a que ens aporti informació on millorar les despeses.
## v1.2.8
AI Coach: Personalització de respostes amb el nom de l'usuari i la pestanya surt replegada per defecte.Informes de cicles: Nou botó per poder tornar a generar els informes sota demanda.
Informes de cicles: Els moviments de les desviacions ara porten a la pantalla de transaccions i s'ha corregit un error on figuraven els ingressos (Nòmina).
Informes de cicles: Es mostra l'import total gastat i les desviacions juntes amb 2 decimals (ex: 233.19€ (+153.19€)).
Opcions: Afegit nou botó 'Versió i Novetats' a la pantalla de perfil per veure què ha canviat a cada versió.
Bugfix important: S'ha arreglat un problema generalitzat de l'App que amagava els moviments fets durant l'últim dia de facturació del cicle (s'excloïen els moviments).
## v1.2.7
Fix case sensitivity in imports
## v1.2.6
Sense canvis: Rellançat a Github.
## v1.2.5
IA: Hem afegit un Coach a la pantalla principal.
Nova Agenda mensual de resum dels cicles i analisis dels problemes que han passat.
## v1.2.4
Inici: Donut amb text correcte.
Mostrar bé lo que son ingressos i retirades de la guardiola.
Detall: € sobrepassats per categoria.
Línia mes anterior.
Tendència: Subcategories al gràfic.
Patrimoni: Retirada de fons corregit.
## v1.2.3
Bugfix amb el deute i les transferencies automatiques.
Moviments fixes: Indicar compte corrent al pagar.
Moviments i general: Mostrar correctament els moviments dins dels cicles de facturació.
## v1.2.2
Inici: Donut obre formatges per Android.
Bugfix: Carregar usuaris pagadors.
Perfil: Edició nom.
Moviments: filtre per dates.
Pressupost: Gràfic a dalt.
Deute: Quadre amortització.
Revisió de la vareta màgica.
Deutes: Visualització temps de venciment.
## v1.2.1
Inici: Pantalla de usuario.
Donut que es pugui veure correctament.
Bugfix de la alta amb codi.
Pressupost: Mitjana de despesa a 3 mesos.
## v1.2.0
Nou Dashboard Intel·ligent: S'ha redissenyat la pantalla principal per centrar-se en l'operativa ràpida i la visualització immediata de l'estat financer.
Panell de Control de Cicles: L'AppBar ara mostra dinàmicament el nom i les dates del cicle de facturació actiu (ex: "Mes de Febrer: 1 Feb - 28 Feb").
Botons d'Accés Ràpid: Introducció de nous accessos directes per a Despesa, Ingrés i la funció Ja he cobrat! per agilitzar el tancament de mes.
Quick Transaction Sheet: Nou component per registrar moviments en un parell de tocs, filtrats per tipus d'operació.
Gràfic de Rosquilla Central: Substitució del text estàtic per un diagrama de donut que mostra la distribució de despeses per categories i el pressupost restant al centre.
Batec del Mes: Integració d'un gràfic de barres diari (cashflow) que mostra l'activitat d'ingressos i despeses dia a dia.
Secció Watchlist: Sistema d'alertes visuals per a subcategories que han consumit més del 80% del seu pressupost mensual.
Nous Gràfics a "Detall Estat":
Burn Rate: Seguiment acumulatiu de despesa vs pressupost ideal lineal.
Month-over-Month (MoM): Comparativa visual directa entre el consum del mes actual i l'anterior per cada categoria.
Reubicació del Patrimoni: S'ha mogut el resum del valor net a la pantalla de Patrimoni per evitar duplicitat i netejar l'inici.
Drill-down de Categories: Nous fulls inferiors detallats per explorar transaccions específiques des dels gràfics.
Neteja de Codi: Correcció de múltiples avisos de linter, millora de constants per a rendiment i eliminació d'imports innecessaris.
Icons d'App: S'han actualitzat i generat els nous assets visuals per a Android i iOS (ic_launcher i logo).
## v1.1.4
Moviments: Al afegir moviments s'actualizen al compte.
Importar: Amb dos formats i també actualitzen al compte.
## v1.1.3
GitHub Actions: Modificació per a que funcioni bé.
## v1.1.2
GitHub Actions: Modificació per a que funcioni bé.
## v1.1.1
GitHub Actions: Modificació per a que funcioni bé.
## v1.1.0
Moviments: Filtratge i acces des del Detall.
Importació: Marquem quins moviments es poden importar i que ja existeixen.
Edició de concepte de moviments al importar.
Pressupost: Millores amb les categories i els mesos fiscals.
## v1.0.2
Configuració automàtica amb GitHub Actions!
## v1.0.1
Primer desplegament de l'aplicació.















