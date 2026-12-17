import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../providers/app_provider.dart';

class ELearningScreen extends StatefulWidget {
  const ELearningScreen({super.key});

  @override
  State<ELearningScreen> createState() => _ELearningScreenState();
}

class _ELearningScreenState extends State<ELearningScreen> {
  int _activeSubTab = 0; // 0: Quizzes, 1: Question Bank, 2: Materials

  // Interactive Question Bank state
  int _qbIndex = 0;
  int? _selectedAnswer;
  bool _isAnswerRevealed = false;
  int _correctCount = 0;

  final _qbQuestions = [
    {
      'question': 'Which condition guarantees that A* search is optimal for tree search?',
      'options': [
        'Heuristic h(n) is admissible (never overestimates)',
        'Heuristic equals step cost',
        'Edge costs are negative',
        'Depth-first search is used first',
      ],
      'correct': 0,
      'explanation': 'A* is optimal if h(n) is admissible (never overestimates cost to goal).',
    },
    {
      'question': 'What does the evaluation function f(n) calculate in A*?',
      'options': [
        'f(n) = g(n) + h(n)',
        'f(n) = g(n) * h(n)',
        'f(n) = h(n) - g(n)',
        'f(n) = max(g, h)',
      ],
      'correct': 0,
      'explanation': 'f(n) = g(n) + h(n), where g is path cost and h is heuristic estimated distance.',
    },
  ];

  @override
  Widget build(BuildContext context) {
    final provider = context.watch<AppProvider>();
    final isAr = provider.isArabic;

    return DefaultTabController(
      length: 3,
      child: Column(
        children: [
          TabBar(
            labelColor: const Color(0xFF059669),
            indicatorColor: const Color(0xFF059669),
            tabs: [
              Tab(text: isAr ? 'الاختبارات' : 'Quizzes'),
              Tab(text: isAr ? 'بنك الأسئلة' : 'Question Bank'),
              Tab(text: isAr ? 'الملفات والمحاضرات' : 'Materials'),
            ],
          ),
          Expanded(
            child: TabBarView(
              children: [
                // 1. Quizzes Tab
                ListView(
                  padding: const EdgeInsets.all(16),
                  children: [
                    Card(
                      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(20)),
                      child: Padding(
                        padding: const EdgeInsets.all(16),
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Row(
                              mainAxisAlignment: MainAxisAlignment.spaceBetween,
                              children: const [
                                Text('CS301 · 10 Marks', style: TextStyle(color: Color(0xFF7C3AED), fontWeight: FontWeight.bold, fontSize: 11)),
                                Chip(label: Text('Open', style: TextStyle(fontSize: 10, color: Colors.green))),
                              ],
                            ),
                            const Text('Heuristic Search & A* Quiz', style: TextStyle(fontWeight: FontWeight.bold, fontSize: 15)),
                            const SizedBox(height: 4),
                            const Text('15 Minutes · 4 Questions · 2 Attempts Allowed', style: TextStyle(fontSize: 11, color: Colors.grey)),
                            const SizedBox(height: 12),
                            ElevatedButton(
                              style: ElevatedButton.styleFrom(
                                backgroundColor: const Color(0xFF7C3AED),
                                foregroundColor: Colors.white,
                                shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
                              ),
                              onPressed: () {
                                ScaffoldMessenger.of(context).showSnackBar(
                                  const SnackBar(content: Text('Starting timed quiz assessment...')),
                                );
                              },
                              child: const Text('Start Quiz'),
                            ),
                          ],
                        ),
                      ),
                    ),
                  ],
                ),

                // 2. Question Bank Practice Tab (1-by-1 interactive question flow)
                ListView(
                  padding: const EdgeInsets.all(16),
                  children: [
                    Card(
                      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(20)),
                      child: Padding(
                        padding: const EdgeInsets.all(16),
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Row(
                              mainAxisAlignment: MainAxisAlignment.spaceBetween,
                              children: [
                                Text(
                                  'Practice Mode: Question ${_qbIndex + 1} of ${_qbQuestions.length}',
                                  style: const TextStyle(fontWeight: FontWeight.bold, color: Color(0xFF059669), fontSize: 12),
                                ),
                                Text('Score: $_correctCount', style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 12)),
                              ],
                            ),
                            const SizedBox(height: 12),
                            Text(
                              _qbQuestions[_qbIndex]['question'] as String,
                              style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 14),
                            ),
                            const SizedBox(height: 14),
                            ...List.generate(
                              (_qbQuestions[_qbIndex]['options'] as List).length,
                              (idx) {
                                final opt = (_qbQuestions[_qbIndex]['options'] as List)[idx];
                                final isSelected = _selectedAnswer == idx;
                                final isCorrect = idx == _qbQuestions[_qbIndex]['correct'];

                                Color? bgColor;
                                if (_isAnswerRevealed) {
                                  if (isCorrect) bgColor = Colors.green.shade100;
                                  if (isSelected && !isCorrect) bgColor = Colors.red.shade100;
                                } else if (isSelected) {
                                  bgColor = Colors.green.shade50;
                                }

                                return Container(
                                  margin: const EdgeInsets.only(bottom: 8),
                                  decoration: BoxDecoration(
                                    color: bgColor ?? Colors.grey.shade50,
                                    borderRadius: BorderRadius.circular(12),
                                    border: Border.all(
                                      color: _isAnswerRevealed
                                          ? (isCorrect ? Colors.green : (isSelected ? Colors.red : Colors.grey.shade300))
                                          : (isSelected ? const Color(0xFF059669) : Colors.grey.shade300),
                                    ),
                                  ),
                                  child: ListTile(
                                    title: Text(opt, style: const TextStyle(fontSize: 12)),
                                    trailing: _isAnswerRevealed
                                        ? (isCorrect ? const Icon(Icons.check_circle, color: Colors.green) : (isSelected ? const Icon(Icons.cancel, color: Colors.red) : null))
                                        : null,
                                    onTap: _isAnswerRevealed ? null : () => setState(() => _selectedAnswer = idx),
                                  ),
                                );
                              },
                            ),
                            if (_isAnswerRevealed)
                              Container(
                                padding: const EdgeInsets.all(10),
                                margin: const EdgeInsets.only(top: 8, bottom: 8),
                                decoration: BoxDecoration(
                                  color: Colors.amber.shade50,
                                  borderRadius: BorderRadius.circular(10),
                                  border: Border.all(color: Colors.amber.shade300),
                                ),
                                child: Text(
                                  'Explanation: ${_qbQuestions[_qbIndex]['explanation']}',
                                  style: TextStyle(fontSize: 11, color: Colors.amber.shade900),
                                ),
                              ),
                            const SizedBox(height: 10),
                            Row(
                              mainAxisAlignment: MainAxisAlignment.end,
                              children: [
                                if (!_isAnswerRevealed)
                                  ElevatedButton(
                                    style: ElevatedButton.styleFrom(backgroundColor: const Color(0xFF059669), foregroundColor: Colors.white),
                                    onPressed: _selectedAnswer == null
                                        ? null
                                        : () {
                                            setState(() {
                                              _isAnswerRevealed = true;
                                              if (_selectedAnswer == _qbQuestions[_qbIndex]['correct']) {
                                                _correctCount++;
                                              }
                                            });
                                          },
                                    child: const Text('Check Answer'),
                                  )
                                else
                                  ElevatedButton(
                                    style: ElevatedButton.styleFrom(backgroundColor: const Color(0xFF059669), foregroundColor: Colors.white),
                                    onPressed: () {
                                      setState(() {
                                        if (_qbIndex + 1 < _qbQuestions.length) {
                                          _qbIndex++;
                                          _selectedAnswer = null;
                                          _isAnswerRevealed = false;
                                        } else {
                                          _qbIndex = 0;
                                          _selectedAnswer = null;
                                          _isAnswerRevealed = false;
                                          _correctCount = 0;
                                        }
                                      });
                                    },
                                    child: Text(_qbIndex + 1 < _qbQuestions.length ? 'Next Question ➔' : 'Restart Bank 🔄'),
                                  ),
                              ],
                            ),
                          ],
                        ),
                      ),
                    ),
                  ],
                ),

                // 3. Materials Tab
                ListView(
                  padding: const EdgeInsets.all(16),
                  children: [
                    Card(
                      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
                      child: ListTile(
                        leading: const Icon(Icons.picture_as_pdf, color: Colors.red),
                        title: const Text('Lecture 04: Heuristic Search & A*', style: TextStyle(fontWeight: FontWeight.bold, fontSize: 13)),
                        subtitle: const Text('CS301 · Week 4 · 4.2 MB', style: TextStyle(fontSize: 11)),
                        trailing: IconButton(
                          icon: const Icon(Icons.download, color: Color(0xFF059669)),
                          onPressed: () {
                            ScaffoldMessenger.of(context).showSnackBar(
                              const SnackBar(content: Text('Saved offline for offline study access')),
                            );
                          },
                        ),
                      ),
                    ),
                  ],
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}
