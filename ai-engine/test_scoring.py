import unittest

from scoring import repeat_practice_estimate, word_error_rate


class ScoringTests(unittest.TestCase):
    def test_exact_repeat(self):
        result = repeat_practice_estimate('The quick brown fox', 'The quick brown fox', 96)
        self.assertEqual(result['exactness_percent'], 100)
        self.assertEqual(result['practice_estimate'], 5)

    def test_word_error_rate(self):
        self.assertEqual(word_error_rate('one two three', 'one two three'), 0)
        self.assertAlmostEqual(word_error_rate('one two three', 'one four three'), 1 / 3)

    def test_low_accuracy_cannot_receive_high_estimate(self):
        result = repeat_practice_estimate('one two three four', 'one', 20)
        self.assertLessEqual(result['practice_estimate'], 2)

    def test_alignment_and_contractions(self):
        result = repeat_practice_estimate("Don't take the blue bus", "Don’t take the red bus now")
        self.assertEqual(result['alignment_counts'], {'missing': 0, 'extra': 1, 'substituted': 1})
        self.assertEqual(result['word_alignment'][0], {'kind':'substituted','expected':'blue','heard':'red'})
        self.assertEqual(result['assessment_basis'], 'text_match')

    def test_no_matching_words_no_acoustic_credit(self):
        self.assertEqual(repeat_practice_estimate('take the bus', 'red green yellow', 100)['practice_estimate'], 0)

    def test_invalid_or_empty_alignment(self):
        for args in [('!!!','hello'), ('hello','???'), ('hello','hello',float('nan')), ('hello','hello',101)]:
            with self.subTest(args=args), self.assertRaises(ValueError):
                repeat_practice_estimate(*args)


if __name__ == '__main__':
    unittest.main()
