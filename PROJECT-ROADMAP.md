# Speakbase — основной план проекта

**Статус:** основной рабочий план. Двигаться строго по этапам; не перескакивать и не объявлять проект готовым до проверки критериев ниже.

## Неизменные правила работы
- Грамматика, лексика и экзаменационные задания опираются на зарегистрированные источники. Для каждой темы фиксируются источник, издание, раздел/юнит и страницы, если они доступны.
- Объяснения, примеры и упражнения формулируются самостоятельно. Не копировать большие фрагменты учебников и готовые упражнения.
- Официальный формат TOEFL проверяется по актуальным материалам ETS. Старые руководства не считаются описанием текущего экзамена.
- Не выдавать оценки ИИ за официальные баллы ETS. Не засчитывать незавершённые Writing/Speaking как объективно проверенные ответы.
- Сохранять независимость данных Марины и Владлена, историю и аудио. Не терять пользовательский прогресс.
- Не перезаписывать существующие локальные изменения. Самостоятельно делать небольшие атомарные commits после завершения логического этапа и прохождения относящихся к нему проверок. Не включать в commit посторонние незавершённые изменения. Push и публикацию выполнять после проверки сборки, тестов и smoke tests; не публиковать при критических ошибках.

## Этапы выполнения
1. **Инвентаризация источников:** каталог, дубликаты, издания, качество извлечения, надёжность и назначение каждого материала.
2. **Карта источников:** связать грамматические темы, CEFR-уровни и академический английский с конкретными юнитами/страницами.
3. **Аудит текущей программы:** сопоставить все существующие уроки с картой, отметить пробелы, повторы, неверную последовательность и слишком упрощённые правила.
4. **Утверждение грамматической программы:** построить последовательность от базовых структур до B2/C1 и грамматики академического английского.
5. **Полноценные уроки:** теория на русском, форма и значение, примеры с переводом, ограничения и исключения, типичные ошибки русскоязычных, применение в академической речи, упражнения и обратная связь.
6. **Ежедневный учебный маршрут:** персональные уроки по датам, корректный календарь, сохранение черновиков, повторение и отсутствие случайных повторов.
7. **Словарь:** независимые словари аккаунтов, ручное добавление, сбор лексики из уроков, категории, контекст, collocations, статусы знания и интервальное повторение.
8. **TOEFL Exam Studio:** актуальные типы заданий ETS 2026, таймеры, навигация, адаптивные модули Reading/Listening, сохранение ответов и разбор.
9. **Reading:** качество текстов, Complete the Words, Read in Daily Life, Read an Academic Passage; ключи, дистракторы, сложность и объяснения.
10. **Listening:** все актуальные типы, естественное аудио, акценты, скрипты, вопросы, аудио-скрипт соответствие и разбор ошибок.
11. **Writing:** Build a Sentence, Write an Email, Write for an Academic Discussion; проверка содержания, полноты, логики, связности, грамматики, лексики и регистра.
12. **Speaking:** Listen and Repeat и Take an Interview; запись, воспроизведение и разбор произношения, понятности, беглости, полноты и структуры ответа.
13. **ИИ-движок:** локальная модель, речевые компоненты, безопасность, обработка ошибок, доступность, скорость и понятный режим деградации при недоступности сервиса.
14. **Адаптивное обучение:** учитывать ошибки, слабые темы, интервальное повторение и менять сложность на основе фактических результатов.
15. **Прогресс:** отдельно показывать курс, навыки, экзаменационную практику, скорость, точность, динамику и повторяющиеся ошибки.
16. **Два аккаунта и синхронизация:** реальный вход, восстановление пароля, независимость данных, одновременная работа и синхронизация устройств.
17. **Аудио и файлы:** разрешения микрофона, загрузка/прослушивание/удаление, приватность, лимиты и восстановление после прерывания.
18. **Интерфейс:** полноценная адаптация всех экранов для телефона и компьютера, навигация, календарь, уроки, словарь, экзамены и аудиоплеер.
19. **Надёжность и QA:** тесты данных и интерфейса, ручная редакторская проверка всех 24 форм, реальное тестирование двух аккаунтов и регрессия.
20. **Документация и выпуск:** инструкции, резервное копирование, известные ограничения, финальный аудит и публикация только после подтверждения готовности.

## Критерии готовности
- Каждый грамматический урок имеет проверяемую привязку к источнику; программа покрывает необходимые уровни и не содержит необъяснённых скачков.
- Все четыре навыка соответствуют актуальному формату TOEFL 2026; адаптивность Reading/Listening не имитируется фиксированным маршрутом.
- Все 24 формы проверены по содержанию, ключам, дистракторам, сложности, естественности языка и аудио.
- Writing/Speaking дают конкретную, аргументированную обратную связь и честно обозначают ограничения автоматической оценки.
- Два реальных аккаунта работают независимо; вход, восстановление, сохранение, аудио и синхронизация проверены на разных устройствах.
- Телефон и компьютер пригодны для ежедневной учёбы; нет критических ошибок и потери прогресса.
- Проект не объявляется готовым до реальной проверки Мариной и Владленом.

**Текущая последовательность:** инвентаризация источников → проверенная карта тем → curriculum A1–C1 → аудит 46 уроков и карта миграции (выполнено; приложение не менялось) → утверждение/миграция программы → полноценные source-based уроки → словарь → экзаменационные банки → ИИ-оценивание → адаптивность и прогресс → два аккаунта и аудио → мобильный/технический QA → финальная публикация.


## Текущий статус грамматики — 25.11.2026

- Подготовлена спецификация реализации A1–C1: постоянные ID, явные CEFR-уровни, prerequisites, контракт содержания, правила проверки упражнений, источниковые статусы, mastery states и критерии публикации (`materials/GRAMMAR-IMPLEMENTATION-SPEC.md`).
- Утверждён методический принцип полного конспекта до практики: обязательная теория показывается целиком, пригодна для записи в тетрадь и остаётся доступной во время/после занятия; искусственного таймера завершения нет.
- Эталон A1-05 расширен: значения и границы Present Simple, subject–verb agreement, полная орфография -s/-es/-ies, формы have/has и be, произношение /s/ /z/ /ɪz/, типичные ошибки, примеры и источниковая карта. Core rules сверены с GR-01/GR-02, дополнительные правила и произношение cross-checked с Cambridge Grammar Today и IDP IELTS (`materials/GRAMMAR-LESSON-A1-05-EXEMPLAR.md`).
- В приложение добавлен отдельный пилот A1-05 из каталога грамматики. Поток: полный конспект → prerequisite check → управляемая практика → pronunciation practice → самостоятельная практика → выходная проверка → TOEFL Speaking transfer. Всего 29 интерактивных заданий; теория доступна возвратом, позиция и ответы сохраняются.
- Прогресс пилота хранится в отдельном поле `course.grammarA105` внутри существующего хранилища профиля. Проверена изоляция ключей `speakbase.v1` и `speakbase.v1.vladlen`; старые 46 индексов и их completion/history не менялись. Миграция старого прогресса не запускалась.
- Браузерный QA пилота прошёл на мобильном viewport: теория появляется первой, таблицы/разделы рендерятся, практика закрыта до перехода, ответы переживают reload, возврат к теории и каталог не теряют прогресс, профили не смешиваются; ошибок страницы нет. Существующие проверки grammar lecture, content, practice bank, interface и mobile compatibility также проходят.
- Следующий контрольный этап: Марина просматривает пилот A1-05 на телефоне/компьютере и оценивает удобство конспекта и практики. После её review корректируем эталон; только затем масштабируем структуру на остальные 93 блока. Старые индексы не переставлять и не мигрировать без отдельного резервного/тестового плана.

## 29 November — adaptive practice v1

Implemented separate opt-in two-stage Reading/Listening in runner 32. Router 35/27, second stage 15/20 from distinct existing forms, same item-type counts, 70% local threshold, lexical-load proxy, independent timers (21/9; 18/7 or 11), saved immutable route and legacy fixed attempts retained. Official ETS confirms multistage design: https://www.in.ets.org/newsroom/toefl-transformation-announcement.html . Splits, threshold and difficulty proxy are SpeakBase design choices, not ETS calibration. Real browser and editorial difficulty acceptance pending. Do not equate results to ETS scores.

## 29 November — real AI checkpoint

Qwen text smoke 6/6 passed in run 46281394297. Launch independent full text acceptance and actual speech backend screening; results pending. A single speech inference slot protects the local service against concurrent speech-model loads. Writing prompt structure checks now reflect authored three-action email and two-viewpoint discussion format; observed lengths are reported rather than treating obsolete editorial ranges as ETS requirements. No account data or learner recordings involved.

## 29 November — adaptive learning practice

New targeted practice is separate from error repetition. It selects unseen same-type closed questions from existing exam banks or the exact grammar lesson, avoids repeated sources, and selects an editorial workload band from recent distinct objective responses. At least 3 checked items are needed: below 50% foundation, from 80% challenge, otherwise mixed. No CEFR or ETS calibration is claimed; Listening review uses browser synthesis. Unrated and AI-only answers are excluded from this difficulty decision. Existing draft protection and profile-local persistence remain in place. Real speech screening passed 4/4 (46282305974); first real full grammar run passed 4 and was blocked after one request, with 20 not run (46282305969).

## 29 November — grammar lesson evidence in adaptive analytics

Read current closed library-lesson evidence from existing reviewSchedule snapshots, with exact current prompt/key/options/alternatives validation. Skip duplicate practice events, newer practice rows and ambiguous same-day legacy records. Integrate latest snapshots into grammar weak-topic/next-task selection and error review, but exclude snapshots from longitudinal trends; no historic attempts invented, no migration, no writes. Open answers continue to use existing AI-linked history. Tests pending.
