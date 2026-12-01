import unittest
from review_audio_asr import norm,align,classify
class TestASR(unittest.TestCase):
    def test_exact(self):self.assertEqual(classify("Hello, I’m here.","hello i'm here!")["label"],"exact")
    def test_align(self):
        n,ops=align(["a","b","c"],["a","d","c","e"])
        self.assertEqual(n,2);self.assertEqual([x["op"] for x in ops],["substitution","insertion"])
    def test_empty(self):self.assertEqual(classify("We are here.","")["label"],"review-high")
    def test_number(self):self.assertNotEqual(classify("Room 4.","Room four.")["label"],"exact")
    def test_negation(self):
        self.assertEqual(classify("I will not go.","I will go.")["edits"],1)
        self.assertEqual(classify("I will not go.","I will go.")["label"],"review-high")
if __name__=="__main__":unittest.main()
